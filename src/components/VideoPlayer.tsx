const VideoPlayer = () => {
  	return (
		<div className="w-full h-full">
			<video className="w-full h-full object-cover" autoPlay muted loop>
					<source src="https://videos.pexels.com/video-files/28013738/12287547_1920_1080_30fps.mp4" type="video/mp4" />
					Your browser does not support the video tag.
			</video>
		</div>
  	);
};

export default VideoPlayer;