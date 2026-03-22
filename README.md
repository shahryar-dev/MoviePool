# 🎬 MoviePool

**MoviePool** is a sleek, high-performance movie explorer built with **React Native** and **Expo**. It allows users to search for their favorite films, watch trailers, find where to stream them, and save them to a personal "Pool" (Watchlist).



## ✨ Features

* **Global Search:** Search through millions of movies and TV shows powered by the OMDb API.
* **Deep Movie Details:** View plot summaries, cast, and runtime.
* **Integrated Ratings:** Real-time ratings from **IMDb**, **Rotten Tomatoes**, and **Metacritic**.
* **Trailer Integration:** Watch official trailers directly on YouTube via the TMDB API.
* **Streaming Discovery:** Find out if a movie is on **Netflix**, **Disney+**, or **Prime Video** using the Watchmode API.
* **The Pool (Watchlist):** Save your must-watch movies locally using `AsyncStorage`.
* **Premium UI:** Dark mode interface with safe-area handling for modern notches and hole-punch displays.

## 🚀 Tech Stack

* **Framework:** React Native (Expo)
* **Icons:** Lucide-react-native
* **Storage:** @react-native-async-storage/async-storage
* **Navigation:** React Navigation (Stack & Tabs)
* **APIs:** OMDb (Search), TMDB (Trailers), Watchmode (Streaming)

## 🛠 Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/shahryar0301/movie-pool.git](https://github.com/shahryar0301/movie-pool.git)
    cd MoviePool
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up API Keys:**
    Open `src/services/api.js` and insert your keys:
    * `OMDB_KEY`
    * `TMDB_KEY`
    * `WATCHMODE_KEY`

4.  **Run the project:**
    ```bash
    npx expo start
    ```

## 📦 Building the APK

To generate a standalone Android APK:
```bash
eas build -p android --profile preview


## 📱 App Gallery

| Home & Search | Movie Details | My Pool |
| :---: | :---: | :---: |
| <img src="screenshots/home_search.JPG" width="250" /> | <img src="screenshots/moviedetailscreen.JPG" width="250" /> | <img src="screenshots/mypoolscreen.JPG" width="250" /> |

## 🛠 Technical Challenges & Solutions

* **Android Notch Handling:** Solved the "Status Bar Bleed" by implementing `StatusBar.currentHeight` offsets to ensure navigation icons never overlap with the system clock.
* **Aspect Ratio Optimization:** Fixed "squashed" movie posters by enforcing a strict `2:3` aspect ratio and using `resizeMode: cover` to maintain visual integrity across different screen sizes.
* **State Synchronization:** Used `useFocusEffect` to ensure the "Pool" (Watchlist) updates in real-time when navigating back from the details screen.
