<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:111827,100:0f766e&height=180&section=header&text=decision-tree-split-lab&fontSize=38&fontColor=ffffff&animation=fadeIn" alt="Animated wave header"/></p>
<p align="center"><img src="https://readme-typing-svg.demolab.com?font=Fira+Code&weight=600&size=22&duration=3000&pause=900&color=14B8A6&center=true&vCenter=true&width=720&lines=Explore+entropy+and+Gini;Understand+information+gain" alt="Animated typing title"/></p>
<p align="center"><img src="https://img.shields.io/github/license/CyberLoop-dev/decision-tree-split-lab" alt="License"/> <img src="https://img.shields.io/github/languages/top/CyberLoop-dev/decision-tree-split-lab" alt="Language"/> <img src="https://img.shields.io/github/stars/CyberLoop-dev/decision-tree-split-lab?style=flat" alt="Stars"/> <img src="https://img.shields.io/github/last-commit/CyberLoop-dev/decision-tree-split-lab" alt="Last commit"/></p>
<p align="center"><img src="assets/mark.svg" width="112" alt="Project mark"/></p>

# 🧭 Overview
A local browser playground comparing entropy and Gini impurity for categorical decision-tree splits on a small sample dataset. Select a feature and impurity measure to see the parent impurity, weighted child impurity, and information gain update instantly.

# ✨ Features
- 📚 Includes a compact, editable-in-code sample classification dataset
- 📐 Computes entropy and Gini impurity from label counts
- 🌿 Groups rows by a selected categorical feature
- 📈 Calculates weighted child impurity and information gain
- 🔒 Performs every calculation locally in your browser

# 🎬 Demo
Run the local server and choose `outlook` or `wind`. Metrics and child groups update in the page. No hosted demo is provided.

# 🚀 Quick Start
Requires Node.js 18+.
```bash
npm start
```
Open `http://localhost:4173`. There are no external runtime dependencies.

# 🧰 Tech Stack
- 🟨 Browser JavaScript
- 🟩 Node.js built-in HTTP server
- 📐 Entropy, Gini, and information-gain calculations

# 🗂️ Folder Structure
```text
server.js          dependency-free local server
public/index.html  controls and results layout
public/styles.css  responsive styling
public/app.js      dataset and split metrics
assets/mark.svg    custom project mark
```

# 🗺️ Roadmap
- [ ] Add numeric threshold splits
- [ ] Allow importing a small CSV dataset
- [ ] Show a step-by-step decision-tree builder

# 🤝 Contributing
Issues and pull requests are welcome. Keep calculations deterministic and add examples for new metrics.

# 📄 License
MIT License. See [LICENSE](LICENSE).

<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:0f766e,100:111827&height=100&section=footer" alt="Animated wave footer"/></p>
