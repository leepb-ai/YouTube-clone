const videos = [
    {
        title: "MIT 18.06 Linear Algebra - Lec 1",
        thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIDbcIMBE-_89kimKpNx6psOwgtqy3rh8_Q&s",
        channel: "MIT OpenCourseWare",
        views: "1.2M",
        posted: "1 hour ago"
    },
    {
        title: "How to Transfer to MIT",
        thumbnail: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIDbcIMBE-_89kimKpNx6psOwgtqy3rh8_Q&s",
        channel: "StudentSuccess",
        views: "500K",
        posted: "2 days ago"
    }
];

const videoFeed = document.getElementById('video-grid');

function renderVideos(videoList) {
    let allCardsHTML = ""; // Builder string

    videoList.forEach(video => {
        allCardsHTML += `
        <div class="video-card">
            <img class="thumbnail" src="${video.thumbnail}" alt="Thumbnail">
            <div class="video-info">
               <div class="channel-icon"></div>
               <div class="text-info">
                  <h3 class="video-title">${video.title}</h3>
                  <p class="channel-name">${video.channel}</p>
                  <p class="stats">${video.views} • ${video.posted}</p>
                </div>
              </div>
        </div>
        `;
    });
    
    videoFeed.innerHTML = allCardsHTML; // Single DOM update
}

renderVideos(videos);