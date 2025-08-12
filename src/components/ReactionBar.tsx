type Props = {
  	onReact: (emoji: string) => void;
};

const EMOJIS = ['👍', '❤️', '😆', '😮', '😢', '😡'];

const ReactionBar = ({ onReact }: Props) => {
  	return (
		<div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white/10 backdrop-blur-md p-2 rounded-full flex space-x-2">
			{EMOJIS.map((emoji) => (
				<button
					key={emoji}
					onClick={() => onReact(emoji)}
					className="text-2xl hover:scale-125 transition-transform"
				>
					{emoji}
				</button>
			))}
		</div>
  	);
};

export default ReactionBar;