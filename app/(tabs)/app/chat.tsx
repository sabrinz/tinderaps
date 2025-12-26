import { useLocalSearchParams } from "expo-router";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { useState } from "react";

type Message = {
  id: number;
  text: string;
  fromMe: boolean;
};

export default function ChatScreen() {
  const { name, image } = useLocalSearchParams<{
    name: string;
    image: string;
  }>();

  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hai 👋", fromMe: false },
    { id: 2, text: "Halo juga 😄", fromMe: true },
  ]);

  const [text, setText] = useState("");

  const sendMessage = () => {
    if (!text.trim()) return;

    setMessages((prev) => [
      ...prev,
      {
        id: Date.now(),
        text,
        fromMe: true,
      },
    ]);

    setText("");
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <View style={styles.header}>
        <Image source={{ uri: image }} style={styles.avatar} />
        <Text style={styles.name}>{name}</Text>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.chat}
        renderItem={({ item }) => (
          <View
            style={[
              styles.bubble,
              item.fromMe ? styles.me : styles.other,
            ]}
          >
            <Text style={styles.message}>{item.text}</Text>
          </View>
        )}
      />

      <View style={styles.inputContainer}>
        <TextInput
          placeholder="Ketik pesan..."
          placeholderTextColor="#64748b"
          style={styles.input}
          value={text}
          onChangeText={setText}
        />
        <TouchableOpacity style={styles.send} onPress={sendMessage}>
          <Text style={styles.sendText}>➤</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
  },
  header: {
    paddingTop: 60,
    paddingBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderColor: "#1e293b",
  },
  avatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    marginRight: 12,
  },
  name: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
  },
  chat: {
    padding: 16,
  },
  bubble: {
    maxWidth: "75%",
    padding: 12,
    borderRadius: 16,
    marginBottom: 10,
  },
  me: {
    alignSelf: "flex-end",
    backgroundColor: "#3b82f6",
    borderTopRightRadius: 4,
  },
  other: {
    alignSelf: "flex-start",
    backgroundColor: "#1e293b",
    borderTopLeftRadius: 4,
  },
  message: {
    color: "#fff",
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: "row",
    padding: 12,
    borderTopWidth: 1,
    borderColor: "#1e293b",
    backgroundColor: "#020617",
  },
  input: {
    flex: 1,
    backgroundColor: "#020617",
    borderWidth: 1,
    borderColor: "#1e293b",
    borderRadius: 24,
    paddingHorizontal: 16,
    color: "#fff",
    height: 44,
  },
  send: {
    marginLeft: 8,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#3b82f6",
    justifyContent: "center",
    alignItems: "center",
  },
  sendText: {
    color: "#fff",
    fontSize: 18,
  },
});
