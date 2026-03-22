# 🎬 MoviePool

**MoviePool** is a sleek, high-performance movie explorer built with **React Native** and **Expo**. It allows users to search for their favorite films, watch trailers, find where to stream them, and save them to a personal "Pool" (Watchlist).

## 📱 App Gallery

| Home & Search | Movie Details | My Pool |
| :---: | :---: | :---: |
| <img src="screenshots/home_search.JPG" width="250" /> | <img src="screenshots/moviedetailscreen.JPG" width="250" /> | <img src="screenshots/mypoolscreen.JPG" width="250" /> |

---

## ✨ Features

* **Global Search:** Search through millions of movies and TV shows powered by the **OMDb API**.
* **Integrated Ratings:** Real-time ratings pulled from **IMDb**, **Rotten Tomatoes**, and **Metacritic**.
* **Trailer Integration:** Watch official trailers directly via the **TMDB API**.
* **Streaming Discovery:** Find out if a movie is on **Netflix**, **Disney+**, or **Prime Video** using the **Watchmode API**.
* **The Pool:** Save your must-watch movies locally using `@react-native-async-storage/async-storage`.
* **Premium UI:** Modern dark-mode interface with full Safe Area handling for notches.

---

## 🛠 Technical Challenges & Solutions

* **Android Notch Handling:** Solved the "Status Bar Bleed" by implementing `StatusBar.currentHeight` offsets to ensure navigation icons never overlap with system UI elements.
* **Poster Aspect Ratio:** Fixed "squashed" movie posters by enforcing a strict `2:3` aspect ratio and using `resizeMode: cover` to maintain visual integrity across various device screen sizes.
* **Data Persistence:** Managed local watchlist state using `AsyncStorage` and ensured real-time UI updates using React Navigation's `useFocusEffect`.

---

## 🚀 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/shahryar-dev/MoviePool.git](https://github.com/shahryar-dev/MoviePool.git)
   cd MoviePool