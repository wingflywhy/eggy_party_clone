import React from 'react';
import { Physics } from '@react-three/rapier';
import Lights from './Lights';
import { Level } from './Level';
import Player from './Player';
import { useGame } from '../stores/useGame';

export default function Game() {
  const blocksCount = useGame((state) => state.blocksCount);
  const blocksSeed = useGame((state) => state.blocksSeed);

  return (
    <>
      <color attach="background" args={['#252525']} />
      <Physics debug={false}>
        <Lights />
        <Level count={blocksCount} seed={blocksSeed} />
        <Player />
      </Physics>
    </>
  );
}