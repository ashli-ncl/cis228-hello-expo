import Checkbox from "expo-checkbox";
import { useState } from "react";
import {
  FlatList,
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Index() {
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  const [count, setCount] = useState(12);

  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([
    { id: "1", text: "Set up Expo Project", done: false },
    { id: "2", text: "Review CIS 228", done: false },
    { id: "3", text: "Install Node.js", done: true }
  ]);

  function greetUser() {
    if (name.trim() !== "") {
      setGreeting(name);
    }
  }

  function resetName() {
    setName("");
    setGreeting("Guest");
  }

  function addTask() {
    if (task.trim() === "") return;

    const newTask = {
      id: Date.now().toString(),
      text: task,
      done: false
    };

    setTasks([...tasks, newTask]);
    setTask("");
  }

  function toggleTask(id: string) {
    setTasks(
      tasks.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={tasks}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <>
            {/* Logo Header */}
            <View style={styles.headerRow}>
              <Image
                source={require("../../assets/arkivlogo.png")}
                style={styles.logo}
              />
            </View>

            {/* Greeting Card */}
            <View style={styles.card}>
              <View style={styles.greetingHeaderRow}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.welcome}>WELCOME TO ARKIV</Text>
                  <Text style={styles.bigGreeting}>
                    Hello, <Text style={styles.nameHighlight}>{greeting}</Text>
                  </Text>
                  <Text style={styles.subtitle}>
                    Ready to start your Arkiv journey?
                  </Text>
                </View>
                <View style={styles.emojiContainer}>
                  <Text style={{ fontSize: 28 }}>👋</Text>
                </View>
              </View>

              <Text style={styles.inputLabel}>WHAT SHOULD WE CALL YOU?</Text>
              <View style={styles.inputWrapper}>
                <Text style={styles.inputIcon}>👤</Text>
                <TextInput
                  placeholder="Type your name here..."
                  placeholderTextColor="#A0ABC0"
                  style={styles.fancyInput}
                  value={name}
                  onChangeText={setName}
                />
              </View>

              <View style={styles.row}>
                <TouchableOpacity style={styles.button} onPress={greetUser}>
                  <Text style={styles.buttonText}>Greet Me 🎉</Text>
                </TouchableOpacity>
                <TouchableOpacity onPress={resetName}>
                  <Text style={styles.resetText}>Reset</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Counter Section */}
            <View style={styles.card}>
              <Text style={styles.section}>INTERACTION COUNTER</Text>
              <View style={styles.counterRow}>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setCount(count - 1)}
                >
                  <Text style={styles.counterSymbol}>-</Text>
                </TouchableOpacity>
                <View style={styles.countBox}>
                  <Text style={styles.count}>{count}</Text>
                  <Text>Current Count</Text>
                </View>
                <TouchableOpacity
                  style={styles.circleBtn}
                  onPress={() => setCount(count + 1)}
                >
                  <Text style={styles.counterSymbol}>+</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Todo Input Section */}
            <Text style={styles.todoTitle}>To‑Do List</Text>
            <View style={styles.row}>
              <TextInput
                placeholder="What needs to be done?"
                style={styles.todoInput}
                value={task}
                onChangeText={setTask}
              />
              <TouchableOpacity style={styles.addBtn} onPress={addTask}>
                <Text style={styles.addText}>  +  </Text>
              </TouchableOpacity>
            </View>
            
            <View style={{ height: 10 }} />
          </>
        }
        renderItem={({ item }) => (
          <View style={styles.todoItem}>
            <Checkbox
              value={item.done}
              onValueChange={() => toggleTask(item.id)}
              color={item.done ? "#F5A623" : undefined}
            />
            <Text
              style={[
                styles.todoText,
                item.done && styles.completed
              ]}
            >
              {item.text}
            </Text>
          </View>
        )}

        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F5F5F5"
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
  },
  logo: {
    width: 90,
    height: 90,
    resizeMode: "contain"
  },
  card: {
    backgroundColor: "white",
    padding: 25,
    borderRadius: 25,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 15,
    elevation: 4,
  },
  
  greetingHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  welcome: {
    color: "#F5A623",
    fontSize: 12,
    fontWeight: "900",
    letterSpacing: 1.5,
    marginBottom: 5,
  },
  bigGreeting: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1A202C",
  },
  nameHighlight: {
    color: "#F5A623",
  },
  subtitle: {
    color: "#718096",
    fontSize: 15,
    marginTop: 5,
    fontWeight: "500",
  },
  emojiContainer: {
    backgroundColor: "#FFF8ED",
    width: 65,
    height: 65,
    borderRadius: 22,
    alignItems: "center",
    justifyContent: "center",
  },
  inputLabel: {
    color: "#A0ABC0",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1,
    marginBottom: 10,
    marginTop: 10,
  },
  inputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7FAFC",
    borderRadius: 15,
    paddingHorizontal: 15,
    marginBottom: 20,
  },
  inputIcon: {
    fontSize: 16,
    marginRight: 10,
  },
  fancyInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    color: "#4A5568",
  },
  button: {
    backgroundColor: "#F5A623",
    paddingVertical: 15,
    paddingHorizontal: 25,
    borderRadius: 15,
  },
  buttonText: {
    color: "white",
    fontWeight: "800",
    fontSize: 16,
  },
  resetText: {
    color: "#A0ABC0",
    fontWeight: "700",
    fontSize: 15,
    marginLeft: 10,
  },

  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10
  },
  section: {
    fontSize: 12,
    color: "gray",
    marginBottom: 10
  },
  counterRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },
  circleBtn: {
    backgroundColor: "#F5A623",
    width: 45,
    height: 45,
    borderRadius: 25,
    alignItems: "center",
    justifyContent: "center"
  },
  counterSymbol: {
    fontSize: 20,
    color: "white"
  },
  countBox: {
    alignItems: "center"
  },
  count: {
    fontSize: 28,
    fontWeight: "bold"
  },
  todoTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10
  },
  todoInput: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 10,
    borderRadius: 8
  },
  addBtn: {
    backgroundColor: "#F5A623",
    padding: 12,
    borderRadius: 8
  },
  addText: {
    color: "white",
    fontWeight: "bold"
  },
  todoItem: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "white",
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
    gap: 10
  },
  todoText: {
    fontSize: 16
  },
  completed: {
    textDecorationLine: "line-through",
    color: "gray"
  }
});
