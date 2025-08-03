import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Box,
  TextField,
  Button,
  Paper,
  CircularProgress,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import axios from "axios";
import "./Chat.css";

const Chat = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const updatedMessages = [...messages, { text: input, sender: "user" }];
    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const response = await axios.post("/chat", { message: input });
      setMessages([
        ...updatedMessages,
        { text: response.data.reply, sender: "bot" },
      ]);
    } catch (error) {
      console.error("Error:", error);
      setMessages([
        ...updatedMessages,
        {
          text: "Sorry, I encountered an error. Please try again.",
          sender: "bot",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box className="chat-container">
      <Container maxWidth="md">
        <Box className="chat-paper">
          <Typography variant="h3" className="chat-title">
            Chat with Our AI Assistant
          </Typography>

          <Box className="messages-paper">
            {messages.map((message, index) => (
              <Box
                key={index}
                className={`message-row ${message.sender === "user" ? "right" : "left"}`}
              >
                <Paper elevation={0} className={`message-bubble ${message.sender}`}>
                  {message.text}
                </Paper>
              </Box>
            ))}
            <div ref={messagesEndRef} />
          </Box>

          <Box display="flex" gap={2}>
            <TextField
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && sendMessage()}
              placeholder="Type your message here..."
              disabled={loading}
              className="chat-input"
              fullWidth
              multiline
              maxRows={3}
            />
            <Button
              onClick={sendMessage}
              className="send-button"
              disabled={loading}
              variant="contained"
              endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <SendIcon />}
            >
              Send
            </Button>
          </Box>
        </Box>
      </Container>
    </Box>
  );
};

export default Chat;
