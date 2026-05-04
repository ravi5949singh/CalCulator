# 🧮  Calculator Web App

A modern and interactive **Scientific Calculator** built using HTML, CSS, and JavaScript.
This project provides advanced mathematical operations with a clean UI and smooth user experience.

---

## 🚀 Features

* ➕ Basic arithmetic operations
* 📐 Scientific functions (sin, cos, tan, log, sqrt)
* 🎯 Expression-based calculation
* 🎨 Modern animated UI design
* ⚡ Real-time display updates
* 📱 Responsive layout

---

## 🎨 UI / UX Design

The interface is designed with:

* 🌌 Animated mathematical background
* 🧊 Glassmorphism calculator panel
* 🎛️ Grid-based button layout
* 🎯 Clear visual hierarchy
* ⚡ Smooth button interactions

---

## 🖥️ UI Structure

```mermaid
graph TD
A[Background Animation] --> B[Calculator Container]
B --> C[Display Screen]
B --> D[Button Grid]
D --> E[Numbers]
D --> F[Operators]
D --> G[Scientific Functions]
```

---

## 🏗️ Application Architecture

```mermaid
graph LR
A[User Input] --> B[Button Click Event]
B --> C[JavaScript Logic]
C --> D[Expression Builder]
D --> E[Safe Evaluation]
E --> F[Result Output]
F --> G[Display Update]
```

---

## 🔄 Workflow Diagram

```mermaid
flowchart TD
A[User Press Button] --> B[Capture Input]
B --> C[Update Expression]
C --> D{Equal Pressed?}
D -->|No| C
D -->|Yes| E[Evaluate Expression]
E --> F[Display Result]
```

---

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (Vanilla JS)

---

## 📂 Project Structure

```bash
calculator-project/
│── index.html
│── style.css
│── script.js
```

---

## ⚙️ How It Works

1. User clicks buttons
2. Input is stored as expression
3. JavaScript processes functions
4. Expression is safely evaluated
5. Result is displayed

---

## ▶️ Run Locally

1. Download or clone the project
2. Open `index.html` in browser

---

## 📸 Screenshot

```md
![Calculator UI](./screenshot.png)
```

---

## 🎯 Key Highlights

* Custom **safe evaluation function**
* Support for **scientific calculations**
* Clean and **interactive UI animations**
* Efficient event handling system

---

## ⚠️ Limitations

* No keyboard input support
* Works only in browser (no backend)

---

## 👨‍💻 Author

**Ravi Singh**
Frontend Developer

---

## ⭐ Support

If you like this project, give it a ⭐ on GitHub!
