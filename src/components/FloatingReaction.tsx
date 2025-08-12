import { motion } from 'framer-motion';

type Props = {
  	emoji: string;
};

const FloatingReaction = ({ emoji }: Props) => {
  	const left = Math.random() * 80 + 10;
  	return (
		<motion.div
			initial={{ bottom: 40, left: `${left}%`, opacity: 1 }}
			animate={{ bottom: '100%', opacity: 0 }}
			transition={{ duration: 2 }}
			className="absolute text-2xl"
			style={{ left: `${left}%` }}
		>
			{emoji}
		</motion.div>
  	);
};

export default FloatingReaction;