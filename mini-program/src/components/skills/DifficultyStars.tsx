import { View } from '@tarojs/components';
import './DifficultyStars.scss';

interface DifficultyStarsProps {
  difficulty: number; // 1-5
  size?: 'sm' | 'md' | 'lg';
}

export default function DifficultyStars({ difficulty, size = 'md' }: DifficultyStarsProps) {
  const maxStars = 5;
  const filledStars = Math.min(Math.max(difficulty, 1), maxStars);

  return (
    <View className={`difficulty-stars difficulty-stars--${size}`}>
      {Array.from({ length: maxStars }).map((_, index) => (
        <View
          key={index}
          className={`star ${index < filledStars ? 'star--filled' : 'star--empty'}`}
        >
          ★
        </View>
      ))}
    </View>
  );
}
