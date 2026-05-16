import { useState } from "react";

export default function App() {
  const [page, setPage] = useState("home");
  const [students, setStudents] = useState([]);

  const [name, setName] = useState("");
  const [mood, setMood] = useState("");
  const [water, setWater] = useState("");
  const [sleep, setSleep] = useState("");

  const [searchName, setSearchName] = useState("");
  const [searchResult, setSearchResult] =
    useState(null);

  // Motivational Quotes
  const quotes = [
    "Take care of your mind as much as your body.",
    "Small progress is still progress.",
    "Rest is productive too.",
    "Your mental health matters.",
    "Believe in yourself and keep going.",
  ];

  const randomQuote =
    quotes[Math.floor(Math.random() * quotes.length)];

  // Mood Emoji Function
  const getMoodEmoji = (mood) => {
    const lowerMood = mood.toLowerCase();

    if (lowerMood.includes("happy")) {
      return "😊";
    } else if (lowerMood.includes("sad")) {
      return "😔";
    } else if (lowerMood.includes("stress")) {
      return "😫";
    } else if (lowerMood.includes("tired")) {
      return "😴";
    } else {
      return "🙂";
    }
  };

  // Rule-Based Classification
  const classifyStress = (sleep, water) => {
    if (sleep < 5 || water < 3) {
      return "High Stress";
    } else if (sleep < 7 || water < 5) {
      return "Moderate Stress";
    } else {
      return "Low Stress";
    }
  };

  // Add Student Record
  const addStudent = () => {
    if (!name || !mood || !water || !sleep) {
      alert("Please fill in all fields.");
      return;
    }

    const stressLevel = classifyStress(
      Number(sleep),
      Number(water)
    );

    const newStudent = {
      name,
      mood,
      water,
      sleep,
      stressLevel,
      date: new Date().toLocaleString(),
    };

    setStudents([...students, newStudent]);

    setName("");
    setMood("");
    setWater("");
    setSleep("");
  };

  // Linear Search
  const linearSearch = () => {
    let found = null;

    for (let i = 0; i < students.length; i++) {
      if (
        students[i].name.toLowerCase() ===
        searchName.toLowerCase()
      ) {
        found = students[i];
        break;
      }
    }

    setSearchResult(found);
  };

  // Quick Sort by Stress Level and Date
  const quickSort = (arr) => {
    if (arr.length <= 1) {
      return arr;
    }

    const priority = {
      "High Stress": 1,
      "Moderate Stress": 2,
      "Low Stress": 3,
    };

    const pivot = arr[arr.length - 1];

    const left = [];
    const right = [];

    for (
      let i = 0;
      i < arr.length - 1;
      i++
    ) {
      const currentStress =
        priority[arr[i].stressLevel];

      const pivotStress =
        priority[pivot.stressLevel];

      // Compare Stress Level
      if (currentStress < pivotStress) {
        left.push(arr[i]);

      } else if (
        currentStress > pivotStress
      ) {
        right.push(arr[i]);

      } else {

        // Compare Date if same stress level
        const currentDate = new Date(
          arr[i].date
        );

        const pivotDate = new Date(
          pivot.date
        );

        if (currentDate > pivotDate) {
          left.push(arr[i]);
        } else {
          right.push(arr[i]);
        }
      }
    }

    return [
      ...quickSort(left),
      pivot,
      ...quickSort(right),
    ];
  };

  // Sort Students
  const sortStudents = () => {
    const sorted = quickSort([...students]);
    setStudents(sorted);
  };

  // Priority Queue
  const priorityStudents = [...students].sort(
    (a, b) => {
      const priority = {
        "High Stress": 1,
        "Moderate Stress": 2,
        "Low Stress": 3,
      };

      return (
        priority[a.stressLevel] -
        priority[b.stressLevel]
      );
    }
  );

  // HOME PAGE
  if (page === "home") {
    return (
      <div style={styles.container}>
        <h1 style={styles.title}>
          🌿 Student Wellness Monitoring
          System
        </h1>

        <div style={styles.homeCard}>
          <h2>📢 Daily Reminders</h2>

          <ul>
            <li>
              💧 Drink at least 8 glasses
              of water.
            </li>

            <li>
              😴 Get 7-8 hours of sleep.
            </li>

            <li>
              📚 Take study breaks
              regularly.
            </li>

            <li>
              🧘 Practice stress
              management.
            </li>

            <li>🍎 Eat healthy meals.</li>
          </ul>
        </div>

        <div style={styles.quoteCard}>
          <h2>✨ Motivational Quote</h2>

          <p style={styles.quoteText}>
            "{randomQuote}"
          </p>
        </div>

        <button
          style={styles.button}
          onClick={() => setPage("system")}
        >
          Enter Wellness System
        </button>
      </div>
    );
  }

  // MAIN SYSTEM
  return (
    <div style={styles.appContainer}>

      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2 style={styles.sidebarTitle}>
          🌿 Wellness
        </h2>

        <button
          style={styles.sidebarButton}
          onClick={() => setPage("home")}
        >
          🏠 Home
        </button>

        <button
          style={styles.sidebarButton}
          onClick={() => {
            document
              .getElementById("checkin")
              .scrollIntoView({
                behavior: "smooth",
              });
          }}
        >
          📝 Check-In
        </button>

        <button
          style={styles.sidebarButton}
          onClick={() => {
            document
              .getElementById("search")
              .scrollIntoView({
                behavior: "smooth",
              });
          }}
        >
          🔍 Search
        </button>

        <button
          style={styles.sidebarButton}
          onClick={() => {
            document
              .getElementById("records")
              .scrollIntoView({
                behavior: "smooth",
              });
          }}
        >
          📋 Records
        </button>

        <button
          style={styles.sidebarButton}
          onClick={() => {
            document
              .getElementById("reports")
              .scrollIntoView({
                behavior: "smooth",
              });
          }}
        >
          📊 Reports
        </button>
      </div>

      {/* Main Content */}
      <div style={styles.mainContent}>
        <h1 style={styles.title}>
          🌿 Student Wellness Monitoring
          System
        </h1>

        <p style={styles.subtitle}>
          Monitor student wellness and
          stress levels.
        </p>

        {/* Check-In */}
        <div
          id="checkin"
          style={styles.card}
        >
          <h2>📝 Student Check-In</h2>

          <input
            type="text"
            placeholder="Student Name"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            style={styles.input}
          />

          <input
            type="text"
            placeholder="Current Mood"
            value={mood}
            onChange={(e) =>
              setMood(e.target.value)
            }
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Glasses of Water"
            value={water}
            onChange={(e) =>
              setWater(e.target.value)
            }
            style={styles.input}
          />

          <input
            type="number"
            placeholder="Hours of Sleep"
            value={sleep}
            onChange={(e) =>
              setSleep(e.target.value)
            }
            style={styles.input}
          />

          <button
            style={styles.button}
            onClick={addStudent}
          >
            + Save Record
          </button>
        </div>

        {/* Search */}
        <div
          id="search"
          style={styles.card}
        >
          <h2>🔍 Search Student</h2>

          <input
            type="text"
            placeholder="Enter Student Name"
            value={searchName}
            onChange={(e) =>
              setSearchName(e.target.value)
            }
            style={styles.input}
          />

          <button
            style={styles.button}
            onClick={linearSearch}
          >
            Search
          </button>

          {searchResult && (
            <div style={styles.result}>
              <p>
                <strong>Name:</strong>{" "}
                {searchResult.name}
              </p>

              <p>
                <strong>Mood:</strong>{" "}
                {getMoodEmoji(
                  searchResult.mood
                )}{" "}
                {searchResult.mood}
              </p>

              <p>
                <strong>Stress:</strong>{" "}
                <span
                  style={{
                    color:
                      searchResult.stressLevel ===
                      "High Stress"
                        ? "red"
                        : searchResult.stressLevel ===
                          "Moderate Stress"
                        ? "orange"
                        : "green",
                    fontWeight: "bold",
                  }}
                >
                  {searchResult.stressLevel}
                </span>
              </p>
            </div>
          )}
        </div>

        {/* Sort */}
        <button
          style={styles.sortButton}
          onClick={sortStudents}
        >
          📊 Sort by Stress Level &
          Date
        </button>

        {/* Records */}
        <div
          id="records"
          style={styles.recordsContainer}
        >
          <h2>📋 Wellness Records</h2>

          {priorityStudents.map(
            (student, index) => (
              <div
                key={index}
                style={styles.studentCard}
              >
                <p>
                  <strong>Name:</strong>{" "}
                  {student.name}
                </p>

                <p>
                  <strong>Mood:</strong>{" "}
                  {getMoodEmoji(student.mood)}{" "}
                  {student.mood}
                </p>

                <p>
                  <strong>Water:</strong>{" "}
                  {student.water} glasses
                </p>

                <p>
                  <strong>Sleep:</strong>{" "}
                  {student.sleep} hours
                </p>

                <p>
                  <strong>
                    Stress Level:
                  </strong>{" "}
                  <span
                    style={{
                      color:
                        student.stressLevel ===
                        "High Stress"
                          ? "red"
                          : student.stressLevel ===
                            "Moderate Stress"
                          ? "orange"
                          : "green",
                      fontWeight: "bold",
                    }}
                  >
                    {student.stressLevel}
                  </span>
                </p>

                <p>
                  <strong>Date:</strong>{" "}
                  {student.date}
                </p>
              </div>
            )
          )}
        </div>

        {/* Reports */}
        <div
          id="reports"
          style={styles.card}
        >
          <h2>📊 Wellness Reports</h2>

          <p>
            <strong>Total Students:</strong>{" "}
            {students.length}
          </p>

          <p>
            <strong>High Stress:</strong>{" "}
            {
              students.filter(
                (s) =>
                  s.stressLevel ===
                  "High Stress"
              ).length
            }
          </p>

          <p>
            <strong>
              Moderate Stress:
            </strong>{" "}
            {
              students.filter(
                (s) =>
                  s.stressLevel ===
                  "Moderate Stress"
              ).length
            }
          </p>

          <p>
            <strong>Low Stress:</strong>{" "}
            {
              students.filter(
                (s) =>
                  s.stressLevel ===
                  "Low Stress"
              ).length
            }
          </p>
        </div>
      </div>
    </div>
  );
}

// Styles
const styles = {
  appContainer: {
    display: "flex",
  },

  container: {
    minHeight: "100vh",
    backgroundColor: "#f4fdf7",
    padding: "20px",
    fontFamily: "Arial",
  },

  sidebar: {
    width: "220px",
    minHeight: "100vh",
    backgroundColor: "#1b5e20",
    padding: "20px",
    color: "white",
  },

  sidebarTitle: {
    textAlign: "center",
    marginBottom: "30px",
  },

  sidebarButton: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontSize: "16px",
  },

  mainContent: {
    flex: 1,
    padding: "20px",
    backgroundColor: "#f4fdf7",
  },

  title: {
    textAlign: "center",
    color: "#2e7d32",
    marginBottom: "20px",
  },

  subtitle: {
    textAlign: "center",
    marginBottom: "20px",
    color: "#555",
  },

  homeCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
  },

  quoteCard: {
    backgroundColor: "#e8f5e9",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    textAlign: "center",
  },

  quoteText: {
    fontSize: "20px",
    fontStyle: "italic",
    color: "#2e7d32",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginTop: "10px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 20px",
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  sortButton: {
    padding: "12px 20px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "20px",
  },

  recordsContainer: {
    marginTop: "20px",
  },

  studentCard: {
    backgroundColor: "white",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "10px",
    boxShadow:
      "0 2px 5px rgba(0,0,0,0.1)",
  },

  result: {
    marginTop: "15px",
    padding: "10px",
    backgroundColor: "#e8f5e9",
    borderRadius: "5px",
  },
};