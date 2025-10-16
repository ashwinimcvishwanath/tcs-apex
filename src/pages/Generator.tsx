import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Send, 
  Code, 
  Save, 
  Copy, 
  MessageSquare, 
  Plus, 
  Star,
  Trash2,
  Menu,
  X,
  Loader2,
  Info,
  Edit,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { useNavigate } from "react-router";
import { useQuery, useMutation, useAction } from "convex/react";
import { api } from "@/convex/_generated/api";
import { toast } from "sonner";
import { Id } from "@/convex/_generated/dataModel";

export default function Generator() {
  const { isAuthenticated, isLoading: authLoading, user } = useAuth();
  const navigate = useNavigate();
  const [message, setMessage] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [saveDialogOpen, setSaveDialogOpen] = useState(false);
  const [snippetToSave, setSnippetToSave] = useState<{code: string, language: string} | null>(null);
  const [editingConversationId, setEditingConversationId] = useState<Id<"conversations"> | null>(null);
  const [editingTitle, setEditingTitle] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Convex queries and mutations
  const conversations = useQuery(api.conversations.getUserConversations);
  const activeConversation = useQuery(api.conversations.getActiveConversation);
  const messages = useQuery(
    api.messages.getConversationMessages,
    activeConversation ? { conversationId: activeConversation._id } : "skip"
  );
  const savedSnippets = useQuery(api.codeSnippets.getUserCodeSnippets);

  const createConversation = useMutation(api.conversations.createConversation);
  const setActiveConversation = useMutation(api.conversations.setActiveConversation);
  const deleteConversation = useMutation(api.conversations.deleteConversation);
  const updateConversationTitle = useMutation(api.conversations.updateConversationTitle);
  const generateCode = useAction(api.ai.generateCodeSnippet);
  const saveSnippet = useMutation(api.codeSnippets.saveCodeSnippet);
  const toggleFavorite = useMutation(api.codeSnippets.toggleFavorite);
  const deleteSnippet = useMutation(api.codeSnippets.deleteCodeSnippet);

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate("/auth");
    }
  }, [authLoading, isAuthenticated, navigate]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Create initial conversation if none exists
  useEffect(() => {
    if (conversations && conversations.length === 0) {
      createConversation({ title: "New Conversation" });
    }
  }, [conversations, createConversation]);

  // Function to generate a more descriptive title based on the first message
  const generateConversationTitle = (firstMessage: string) => {
    // Truncate and clean up the first message to create a title
    let title = firstMessage.trim();
    
    // Remove any extra whitespace and limit length
    title = title.replace(/\s+/g, ' ').substring(0, 30);
    
    // Add ellipsis if truncated
    if (firstMessage.length > 30) {
      title += '...';
    }
    
    // If the message is empty or too short, use a default title
    if (title.length < 3) {
      title = "New Conversation";
    }
    
    return title;
  };

  const handleSendMessage = async () => {
    if (!message.trim() || !activeConversation || isGenerating) return;

    const userMessage = message;
    setMessage("");
    setIsGenerating(true);

    try {
      // Update conversation title based on first message if it's still the default
      if (activeConversation && activeConversation.title === "New Conversation") {
        const newTitle = generateConversationTitle(userMessage);
        await updateConversationTitle({ conversationId: activeConversation._id, title: newTitle });
      }

      await generateCode({
        conversationId: activeConversation._id,
        userMessage,
      });
      toast.success("Code generated successfully!");
    } catch (error) {
      toast.error("Failed to generate code. Please try again.");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleNewConversation = async () => {
    try {
      await createConversation({ title: "New Conversation" });
      toast.success("New conversation started!");
    } catch (error) {
      toast.error("Failed to create conversation");
    }
  };

  const handleSaveSnippet = async (code: string, language: string) => {
    setSnippetToSave({ code, language });
    setSaveDialogOpen(true);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard!");
  };

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="neo-brutal bg-primary text-primary-foreground p-8">
          <Loader2 className="h-8 w-8 animate-spin mx-auto mb-4" />
          <p className="neo-brutal-text">LOADING...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex">
      {/* Sidebar */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div
            initial={{ x: -400 }}
            animate={{ x: 0 }}
            exit={{ x: -400 }}
            className="fixed inset-y-0 left-0 z-50 w-80 bg-sidebar border-r-4 border-black shadow-lg lg:relative lg:translate-x-0"
          >
            <div className="flex flex-col h-full">
              {/* Sidebar Header */}
              <div className="neo-brutal bg-primary text-primary-foreground p-4 flex justify-between items-center">
                <h2 className="font-bold neo-brutal-text">CONVERSATIONS</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setSidebarOpen(false)}
                  className="lg:hidden text-primary-foreground hover:bg-primary-foreground/20"
                >
                  <X className="h-5 w-5" />
                </Button>
              </div>

              {/* New Conversation Button */}
              <div className="p-4">
                <Button
                  onClick={handleNewConversation}
                  className="neo-brutal neo-brutal-hover bg-accent text-accent-foreground neo-brutal-text w-full"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  NEW CHAT
                </Button>
              </div>

              {/* Conversations List */}
              <div className="flex-1 overflow-y-auto p-4 space-y-2">
                {conversations?.map((conv) => (
                  <motion.div
                    key={conv._id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="flex items-center gap-2"
                  >
                    {editingConversationId === conv._id ? (
                      // Edit mode
                      <div className="flex items-center gap-2 w-full">
                        <Input
                          value={editingTitle}
                          onChange={(e) => setEditingTitle(e.target.value)}
                          className="flex-1 neo-brutal text-sm"
                          onKeyDown={async (e) => {
                            if (e.key === 'Enter') {
                              try {
                                await updateConversationTitle({ 
                                  conversationId: conv._id, 
                                  title: editingTitle 
                                });
                                setEditingConversationId(null);
                                toast.success("Title updated");
                              } catch (error) {
                                toast.error("Failed to update title");
                              }
                            } else if (e.key === 'Escape') {
                              setEditingConversationId(null);
                            }
                          }}
                          autoFocus
                        />
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 flex-shrink-0"
                          onClick={async () => {
                            try {
                              await updateConversationTitle({ 
                                conversationId: conv._id, 
                                title: editingTitle 
                              });
                              setEditingConversationId(null);
                              toast.success("Title updated");
                            } catch (error) {
                              toast.error("Failed to update title");
                            }
                          }}
                        >
                          <Check className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 flex-shrink-0"
                          onClick={() => setEditingConversationId(null)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    ) : (
                      // View mode
                      <>
                        <Button
                          variant={activeConversation?._id === conv._id ? "default" : "outline"}
                          className={`neo-brutal flex-1 justify-start text-left ${
                            activeConversation?._id === conv._id 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-background text-foreground"
                          }`}
                          onClick={() => setActiveConversation({ conversationId: conv._id })}
                        >
                          <MessageSquare className="mr-2 h-4 w-4 flex-shrink-0" />
                          <div className="flex flex-col min-w-0">
                            <span 
                              className="truncate font-medium"
                              title={conv.title} // Show full title on hover
                            >
                              {conv.title}
                            </span>
                            <span className="text-xs opacity-75 truncate">
                              {new Date(conv._creationTime).toLocaleDateString()}
                            </span>
                          </div>
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 flex-shrink-0"
                          onClick={(e) => {
                            e.stopPropagation();
                            setEditingConversationId(conv._id);
                            setEditingTitle(conv.title);
                          }}
                        >
                          <Edit className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 flex-shrink-0"
                          onClick={async (e) => {
                            e.stopPropagation();
                            if (window.confirm("Are you sure you want to delete this conversation?")) {
                              try {
                                await deleteConversation({ conversationId: conv._id });
                                toast.success("Conversation deleted");
                              } catch (error) {
                                toast.error("Failed to delete conversation");
                              }
                            }
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </>
                    )}
                  </motion.div>
                ))}
              </div>

              {/* Saved Snippets */}
              <div className="border-t-4 border-black p-4">
                <h3 className="font-bold neo-brutal-text mb-4">SAVED SNIPPETS</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {savedSnippets?.slice(0, 5).map((snippet) => (
                    <div
                      key={snippet._id}
                      className="neo-brutal bg-muted text-muted-foreground p-2 text-sm"
                    >
                      <div className="flex justify-between items-start">
                        <span className="truncate font-semibold">{snippet.title}</span>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => toggleFavorite({ snippetId: snippet._id })}
                          >
                            <Star className={`h-3 w-3 ${snippet.isFavorite ? 'fill-current' : ''}`} />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => deleteSnippet({ snippetId: snippet._id })}
                          >
                            <Trash2 className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="neo-brutal bg-primary text-primary-foreground p-4 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-primary-foreground hover:bg-primary-foreground/20"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <h1 className="text-2xl font-bold neo-brutal-text">CODE GENERATOR</h1>
          </div>
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="text-primary-foreground hover:bg-primary-foreground/20 neo-brutal-text"
          >
            HOME
          </Button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages?.map((msg, index) => (
            <motion.div
              key={msg._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-3xl neo-brutal p-3 ${
                  msg.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-accent text-accent-foreground'
                }`}
              >
                <div className="flex items-center gap-2 mb-2">
                  {msg.role === 'user' ? (
                    <span className="font-bold neo-brutal-text">YOU</span>
                  ) : (
                    <Code className="h-4 w-4" />
                  )}
                </div>
                
                {/* Improved content display with basic markdown-like formatting */}
                <div className="mb-3 text-sm leading-relaxed">
                  {msg.content.split('\n').map((line, lineIndex) => (
                    <p key={lineIndex} className="mb-2 last:mb-0">
                      {renderFormattedText(line)}
                    </p>
                  ))}
                </div>
                
                {msg.codeSnippet && (
                  <div className="mt-3">
                    <div className="code-block p-3 font-mono relative">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-accent font-bold text-sm">PYTHON CODE:</span>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-accent hover:bg-accent/20"
                            onClick={() => copyToClipboard(msg.codeSnippet!)}
                          >
                            <Copy className="h-3 w-3" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 text-accent hover:bg-accent/20"
                            onClick={() => handleSaveSnippet(msg.codeSnippet!, msg.language || 'python')}
                          >
                            <Save className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                      <pre className="whitespace-pre-wrap text-xs bg-black/10 p-2 rounded">
                        {msg.codeSnippet}
                      </pre>
                    </div>
                    
                    {msg.explanation && (
                      <div className="mt-2 neo-brutal bg-muted text-muted-foreground p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <Info className="h-4 w-4 text-muted-foreground" />
                          <strong className="neo-brutal-text text-sm">EXPLANATION:</strong>
                        </div>
                        <div className="mt-1 text-sm leading-relaxed">
                          {msg.explanation.split('\n\n').map((paragraph, paraIndex) => (
                            <p key={paraIndex} className="mb-3 last:mb-0">
                              {renderFormattedText(paragraph)}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          ))}
          
          {isGenerating && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="neo-brutal bg-accent text-accent-foreground p-4">
                <div className="flex items-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="font-bold neo-brutal-text">GENERATING CODE...</span>
                </div>
              </div>
            </motion.div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="neo-brutal bg-secondary text-secondary-foreground p-6">
          <div className="flex gap-4">
            <Input
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="DESCRIBE THE PYTHON CODE YOU NEED..."
              className="neo-brutal bg-background text-foreground neo-brutal-text flex-1"
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              disabled={isGenerating}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!message.trim() || isGenerating}
              className="neo-brutal neo-brutal-hover neo-brutal-active bg-primary text-primary-foreground neo-brutal-text px-8"
            >
              {isGenerating ? (
                <Loader2 className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>
      </div>

      {/* Save Dialog */}
      <AnimatePresence>
        {saveDialogOpen && snippetToSave && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="neo-brutal bg-background text-foreground p-6 max-w-md w-full"
            >
              <h3 className="text-xl font-bold neo-brutal-text mb-4">SAVE CODE SNIPPET</h3>
              
              <form
                onSubmit={async (e) => {
                  e.preventDefault();
                  const formData = new FormData(e.currentTarget);
                  const title = formData.get('title') as string;
                  const description = formData.get('description') as string;
                  const tags = (formData.get('tags') as string).split(',').map(t => t.trim()).filter(Boolean);
                  
                  try {
                    await saveSnippet({
                      title,
                      description,
                      code: snippetToSave.code,
                      language: snippetToSave.language,
                      tags,
                    });
                    toast.success("Snippet saved successfully!");
                    setSaveDialogOpen(false);
                    setSnippetToSave(null);
                  } catch (error) {
                    toast.error("Failed to save snippet");
                  }
                }}
                className="space-y-4"
              >
                <Input
                  name="title"
                  placeholder="SNIPPET TITLE"
                  className="neo-brutal"
                  required
                />
                <Textarea
                  name="description"
                  placeholder="DESCRIPTION (OPTIONAL)"
                  className="neo-brutal"
                />
                <Input
                  name="tags"
                  placeholder="TAGS (COMMA SEPARATED)"
                  className="neo-brutal"
                />
                
                <div className="flex gap-4">
                  <Button
                    type="submit"
                    className="neo-brutal neo-brutal-hover bg-primary text-primary-foreground neo-brutal-text flex-1"
                  >
                    SAVE
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setSaveDialogOpen(false);
                      setSnippetToSave(null);
                    }}
                    className="neo-brutal neo-brutal-hover flex-1"
                  >
                    CANCEL
                  </Button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Helper function to render text with basic markdown-like formatting
const renderFormattedText = (text: string) => {
  // Split text into parts by bold markers (**)
  const parts = text.split(/\*\*(.*?)\*\*/);
  
  return parts.map((part, index) => {
    // Odd indices are the bold text (between **)
    if (index % 2 === 1) {
      return <strong key={index} className="font-bold">{part}</strong>;
    }
    return part;
  });
};
