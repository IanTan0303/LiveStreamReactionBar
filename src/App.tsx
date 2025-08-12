import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import VideoPlayer from './components/VideoPlayer';
import ReactionBar from './components/ReactionBar';
import FloatingReaction from './components/FloatingReaction';

const EMOJIS = ['👍', '❤️', '😆', '😮', '😢', '😡'];

const App = () => {
  	const [reactions, setReactions] = useState<string[]>([]);
	const [viewerCount, setViewerCount] = useState<number>(49); // Arbitrary number

	// Triggers floating emoji animation when user presses an emoji
  	const handleReaction = (emoji: string) => {
		setReactions([...reactions, emoji]);
		setTimeout(() => {
			setReactions((prev) => prev.slice(1));
		}, 3000);
  	};

	// Simulate other users reacting every 0 to 3 seconds
	useEffect(() => {
		const interval = setInterval(() => {
			const randomEmoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
			handleReaction(randomEmoji);
		}, Math.random() * 3000); // Randomly generated interval of time

		return () => clearInterval(interval);
	}, []);

	// Simulate viewer count changing every 0 to 3 seconds
	useEffect(() => {
		const interval = setInterval(() => {
		setViewerCount((prev) => {
			const change = Math.floor(Math.random() * 11) - 5; // Viewer count change range is -5 to +5
			return Math.max(0, prev + change);
		});
		}, Math.random() * 3000);

		return () => clearInterval(interval);
	}, []);

  	return (
		<div className="relative w-full h-screen overflow-hidden bg-black">
			{/* Viewer count display */}
			<div className="absolute top-4 left-4 text-white text-sm bg-black/50 px-3 py-1 rounded-full shadow">
				👁️{' '}
				<motion.span
					key={viewerCount} // triggers animation on change
					initial={{ opacity: 0, scale: 0.8 }}
					animate={{ opacity: 1, scale: 1 }}
					transition={{ duration: 0.3 }}
					className="inline-block"
				>
					{viewerCount}
				</motion.span>{' '}
				viewers
			</div>
			
			<VideoPlayer />
			<ReactionBar onReact={handleReaction} />
			{reactions.map((emoji, index) => (
				<FloatingReaction key={index} emoji={emoji} />
			))}
		</div>
  	);
};

export default App;