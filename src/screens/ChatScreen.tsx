import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useChatStore } from "../state/chatStore";
import { ChatMessage } from "../types/chat";
import { getSofiaAIResponse } from "../api/sofia-ai-service";
import { safeFormatTime } from "../utils/dateUtils";

const MessageBubble = ({ message }: { message: ChatMessage }) => {
  const isUser = message.role === "user";
  
  // Safety check for message content
  if (!message || !message.content) {
    return null;
  }
  
  return (
    <View
      className={`mb-4 ${
        isUser ? "items-end" : "items-start"
      }`}
    >
      <View
        className={`max-w-[80%] px-4 py-3 rounded-2xl ${
          isUser
            ? "bg-blue-500 rounded-br-md"
            : message.error
            ? "bg-red-100 border border-red-300 rounded-bl-md"
            : "bg-gray-100 rounded-bl-md"
        }`}
      >
        <Text
          className={`text-base leading-5 ${
            isUser
              ? "text-white"
              : message.error
              ? "text-red-700"
              : "text-gray-800"
          }`}
        >
          {message.content}
        </Text>
        {message.isTyping && (
          <View className="flex-row items-center mt-2">
            <View className="flex-row space-x-1">
              <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
              <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
              <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
            </View>
          </View>
        )}
      </View>
      <Text className="text-xs text-gray-500 mt-1 px-2">
        {safeFormatTime(message.timestamp, "bg-BG", {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </Text>
    </View>
  );
};

export default function ChatScreen() {
  const insets = useSafeAreaInsets();
  const [inputText, setInputText] = useState("");
  const flatListRef = useRef<FlatList>(null);
  
  const { messages, isLoading, addMessage, setLoading } = useChatStore();

  const scrollToBottom = () => {
    if (flatListRef.current && messages.length > 0) {
      flatListRef.current.scrollToEnd({ animated: true });
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    // Add welcome message on first load
    if (messages.length === 0) {
      addMessage({
        role: "assistant",
        content: "Здравейте! Аз съм София AI, вашият виртуален асистент за Столична община София. Как мога да ви помогна днес?\n\nМога да отговоря на въпроси за:\n• Общински услуги и процедури\n• Контакти и работно време\n• Обществен транспорт\n• Събиране на отпадъци\n• И много други...",
      });
    }
  }, [messages.length, addMessage]);

  const handleSendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText.trim();
    setInputText("");

    try {
      // Add user message
      addMessage({
        role: "user",
        content: userMessage,
      });

      setLoading(true);

      const response = await getSofiaAIResponse(userMessage);
      
      if (response && response.trim()) {
        addMessage({
          role: "assistant",
          content: response,
        });
      } else {
        throw new Error("Empty response from AI service");
      }
    } catch (error) {
      console.error("Error getting AI response:", error);
      
      addMessage({
        role: "assistant",
        content: "Съжалявам, възникна грешка при обработката на вашето съобщение. Моля, опитайте отново или се свържете с контактния център на Столична община на телефон 02/9155 155.",
        error: true,
      });
    } finally {
      setLoading(false);
    }
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <MessageBubble message={item} />
  );

  return (
    <KeyboardAvoidingView
      className="flex-1 bg-white"
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      keyboardVerticalOffset={Platform.OS === "ios" ? 90 : 0}
    >
      {/* Header */}
      <View
        className="bg-blue-600 px-4 py-3 flex-row items-center"
        style={{ paddingTop: insets.top + 12 }}
      >
        <View className="w-10 h-10 bg-white rounded-full items-center justify-center mr-3">
          <Ionicons name="chatbubbles" size={20} color="#2563eb" />
        </View>
        <View className="flex-1">
          <Text className="text-white font-semibold text-lg">София AI</Text>
          <Text className="text-blue-100 text-sm">
            Виртуален асистент на Столична община
          </Text>
        </View>
        <Pressable
          className="w-10 h-10 items-center justify-center"
          onPress={() => {
            Alert.alert(
              "Изчистване на чата",
              "Сигурни ли сте, че искате да изчистите всички съобщения?",
              [
                { text: "Отказ", style: "cancel" },
                {
                  text: "Изчисти",
                  style: "destructive",
                  onPress: () => useChatStore.getState().clearMessages(),
                },
              ]
            );
          }}
        >
          <Ionicons name="trash-outline" size={20} color="white" />
        </Pressable>
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages.filter(msg => !msg.isTyping)}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id || `msg-${Date.now()}`}
        className="flex-1 px-4"
        contentContainerStyle={{ paddingTop: 16, paddingBottom: 16 }}
        showsVerticalScrollIndicator={false}
        onContentSizeChange={scrollToBottom}
        onLayout={scrollToBottom}
        removeClippedSubviews={true}
        maxToRenderPerBatch={10}
        windowSize={10}
      />

      {/* Typing indicator */}
      {isLoading && (
        <View className="px-4 pb-2">
          <View className="bg-gray-100 rounded-2xl rounded-bl-md px-4 py-3 self-start max-w-[80%]">
            <View className="flex-row items-center">
              <Text className="text-gray-600 mr-2">София AI пише</Text>
              <View className="flex-row space-x-1">
                <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
                <View className="w-2 h-2 bg-gray-400 rounded-full animate-pulse" />
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Input */}
      <View
        className="bg-gray-50 px-4 py-3 flex-row items-end border-t border-gray-200"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <TextInput
          className="flex-1 bg-white rounded-full px-4 py-3 mr-3 text-base border border-gray-200"
          placeholder="Напишете вашия въпрос..."
          placeholderTextColor="#9ca3af"
          value={inputText}
          onChangeText={setInputText}
          multiline
          maxLength={500}
          onSubmitEditing={handleSendMessage}
        />
        <Pressable
          className={`w-12 h-12 rounded-full items-center justify-center ${
            inputText.trim() && !isLoading
              ? "bg-blue-500"
              : "bg-gray-300"
          }`}
          onPress={handleSendMessage}
          disabled={!inputText.trim() || isLoading}
        >
          <Ionicons
            name="send"
            size={20}
            color={inputText.trim() && !isLoading ? "white" : "#6b7280"}
          />
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}