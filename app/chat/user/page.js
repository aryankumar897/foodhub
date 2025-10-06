"use client";
import React, { useState, useEffect, useRef } from "react";
import {
  Avatar,
  Box,
  IconButton,
  InputBase,
  Paper,
  Typography,
} from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import chatStyles from "./chatStyles";
import { useSession } from "next-auth/react";
import Pusher from "pusher-js";

const ChatBox = () => {
  const { data: session } = useSession();

  const [messages, setMessages] = useState([]);

  const [input, setInput] = useState("");

  const [isTyping, setIsTyping] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const messagesEndRef = useRef(null);

  const ADMIN_ID = "6887bdada574d24078fcb740";


  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);




  useEffect(() => {
    if (!session) return;

    const pusher = new Pusher(process.env.KEY, {
      cluster: process.env.CLUSTER,
      forceTLS: true,
    });

    const channel = pusher.subscribe("chat-channel");

    channel.bind("new-message", (data) => {
      const message = data.message;

      if (
        (message.sender_id === session.user._id &&
          message.receiver_id === ADMIN_ID) ||
        (message.sender_id === ADMIN_ID &&
          message.receiver_id === session.user._id)
      ) {
        setMessages((prev) => [...prev, message]);
      }
    });

    channel.bind("typing", (data) => {
      console.log("typing", data);

      if (data.userId === ADMIN_ID && data.receiverId === session.user._id) {
        setIsTyping(true);
        const timer = setTimeout(() => setIsTyping(false), 1000);
        return () => clearTimeout(timer);
      }
    });

    return () => {
      channel.unbind_all();
      channel.unsubscribe();

      pusher.disconnect();
    };
  }, [session]);

  useEffect(() => {
    if (!session?.user?._id) return;

    const fetchMessages = async () => {
      try {
        const response = await fetch(
          `${process.env.API}/chats?user_id=${session.user._id}&admin_id=${ADMIN_ID}`
        );

        if (!response.ok) {
          throw new Error("Network response was not ok");
        }

        const data = await response.json();

        setMessages(data);
      } catch (error) {
        console.log("erorr fetching messages", error);
      }
    };

    fetchMessages();
  }, [session]);

  const handleSend = async (e) => {
    if (e) e.preventDefault();

    if (!input.trim() || !session || isSending) return;

    setIsSending(true);

    try {
      const response = await fetch(`${process.env.API}/chats`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          sender_id: session.user._id,
          receiver_id: ADMIN_ID,
          message: input,
        }),
      });

      if (!response.ok) {
        throw new Error("failed to send meaage");
      }

      setInput("");
    } catch (error) {
      console.log("error sending message");
    } finally {
      setIsSending(false);
    }
  };

  const handleTyping = async () => {
    if (!session) return;

    try {
      await fetch(`${process.env.API}/typing`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify({
          userId: session.user._id,
          receiverId: ADMIN_ID,
        }),
      });
    } catch (error) {
      console.log("error sending typing notification", error);
    }
  };

  return (
    <>
      <Typography
        variant="h6"
        sx={{ textAlign: "center", mb: 1, fontWeight: "bold" }}
      >
        Messages
      </Typography>

      <Box sx={chatStyles.chatWrapper}>
        <Box sx={chatStyles.messagesContainer}>
          {messages.map((msg) => (
            <Box
              key={msg._id}
              sx={
                msg.sender_id === session?.user._id
                  ? chatStyles.sentMessage
                  : chatStyles.receivedMessage
              }
            >
              {msg.sender_id !== session?.user._id && (
                <Avatar sx={chatStyles.avatar} src="/admin-avatar.png" />
              )}
              <Box sx={chatStyles.messageBubble}>
                <Typography>{msg.message}</Typography>
                <Typography variant="caption" sx={{ color: "gray" }}>
                  {new Date(msg.createdAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </Typography>
              </Box>
              {msg.sender_id === session?.user._id && (
                <Avatar
                  sx={chatStyles.avatar}
                  src={session.user.image}
                  alt="User Avatar"
                />
              )}
            </Box>
          ))}

          {isTyping && (
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                padding: "8px 16px",
                margin: "8px 0",
              }}
            >
              <Avatar sx={chatStyles.avatar} src="/admin-avatar.png" />
              <Box sx={chatStyles.typingIndicator}>
                <span></span>
                <span></span>
                <span></span>
              </Box>
            </Box>
          )}

          <div ref={messagesEndRef} />
        </Box>

        <Paper
          component="form"
          sx={chatStyles.inputContainer}
          onSubmit={handleSend}
        >
          <InputBase
            sx={chatStyles.inputBox}
            placeholder="Type a message..."
            value={input}
            onChange={(e) => {
              setInput(e.target.value);
              handleTyping();
            }}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
          />
          <IconButton type="submit" disabled={!input.trim() || isSending}>
            <SendIcon sx={{ color: "#ff1100ff" }} />
          </IconButton>
        </Paper>
      </Box>
    </>
  );
};

export default ChatBox;
