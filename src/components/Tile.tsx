import { motion } from 'framer-motion';
import { type Tile as TileType } from '../types';

interface Props {
  tile: TileType;
  dynamicValue?: number;
  small?: boolean;
}

export const TileCard = ({ tile, dynamicValue, small = false }: Props) => {
  const value = tile.category === 'number' ? tile.faceValue : dynamicValue;
  const isNumber = tile.category === 'number';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      className={`bg-white text-slate-900 rounded-lg shadow-xl flex flex-col items-center justify-center border-b-4 border-slate-300
        ${small ? 'w-16 h-20 text-xs' : 'w-32 h-44 text-lg'}`}
    >
      <div className="font-bold text-center px-1">
        {tile.name}
      </div>
      <div className={`mt-2 font-mono font-bold ${small ? 'text-lg' : 'text-3xl'} ${isNumber ? 'text-blue-600' : 'text-rose-600'}`}>
        {value}
      </div>
    </motion.div>
  );
};