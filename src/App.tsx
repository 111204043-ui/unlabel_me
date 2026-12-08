/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { EndingScreen } from './components/EndingScreen';
import { LabelPhase } from './components/FlowerSpecimen';
import { GardenScreen } from './components/GardenScreen';
import { IntroScreen } from './components/IntroScreen';
import { FlowerId } from './data/content';

type Stage = 'intro' | 'garden' | 'ending';

function createInitialLabelState(): Record<FlowerId, [LabelPhase, LabelPhase]> {
  return {
    lily: ['attached', 'attached'],
    violet: ['attached', 'attached'],
    anemone: ['attached', 'attached'],
    cosmos: ['attached', 'attached'],
  };
}

function createInitialBloomedMap(): Record<FlowerId, boolean> {
  return {
    lily: false,
    violet: false,
    anemone: false,
    cosmos: false,
  };
}

const PEEL_DURATION_MS = 880;
const ENDING_DELAY_MS = 2500;

export default function App() {
  const [stage, setStage] = useState<Stage>('intro');
  const [labelState, setLabelState] = useState<Record<FlowerId, [LabelPhase, LabelPhase]>>(
    createInitialLabelState,
  );
  const [justBloomedMap, setJustBloomedMap] = useState<Record<FlowerId, boolean>>(
    createInitialBloomedMap,
  );

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearAllTimers();
  }, [clearAllTimers]);

  const handleEnterGarden = useCallback(() => {
    setStage('garden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleRestart = useCallback(() => {
    clearAllTimers();
    setLabelState(createInitialLabelState());
    setJustBloomedMap(createInitialBloomedMap());
    setStage('intro');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearAllTimers]);

  const handleProceedToEnding = useCallback(() => {
    clearAllTimers();
    setStage('ending');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [clearAllTimers]);

  const handlePeelLabel = useCallback(
    (flowerId: FlowerId, labelIndex: 0 | 1) => {
      setLabelState((prev) => {
        if (prev[flowerId][labelIndex] !== 'attached') {
          return prev;
        }
        const nextPair: [LabelPhase, LabelPhase] = [...prev[flowerId]] as [
          LabelPhase,
          LabelPhase,
        ];
        nextPair[labelIndex] = 'peeling';

        const updated: Record<FlowerId, [LabelPhase, LabelPhase]> = {
          ...prev,
          [flowerId]: nextPair,
        };

        return updated;
      });

      // Settle fallen label on ground and reveal hanging positive paper tag after peel animation
      const settleTimer = window.setTimeout(() => {
        setLabelState((prev) => {
          const nextPair: [LabelPhase, LabelPhase] = [...prev[flowerId]] as [
            LabelPhase,
            LabelPhase,
          ];
          if (nextPair[labelIndex] === 'peeling') {
            nextPair[labelIndex] = 'fallen';
          }
          return {
            ...prev,
            [flowerId]: nextPair,
          };
        });
      }, PEEL_DURATION_MS);

      timersRef.current.push(settleTimer);
    },
    [],
  );

  // Mark each flower as newly bloomed once both labels have been clicked
  useEffect(() => {
    setJustBloomedMap((prev) => {
      let changed = false;
      const next = { ...prev };
      (Object.keys(labelState) as FlowerId[]).forEach((id) => {
        const bothRemoved =
          labelState[id][0] !== 'attached' && labelState[id][1] !== 'attached';
        if (bothRemoved && !prev[id]) {
          next[id] = true;
          changed = true;
        }
      });
      return changed ? next : prev;
    });
  }, [labelState]);

  // Automatically transition to Ending after all four flowers finish blooming & tags settle
  useEffect(() => {
    if (stage !== 'garden') return;

    const allFallen = (Object.values(labelState) as [LabelPhase, LabelPhase][]).every(
      ([a, b]) => a === 'fallen' && b === 'fallen',
    );

    if (!allFallen) return;

    const endingTimer = window.setTimeout(() => {
      setStage('ending');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, ENDING_DELAY_MS);

    timersRef.current.push(endingTimer);

    return () => {
      window.clearTimeout(endingTimer);
    };
  }, [labelState, stage]);

  return (
    <div className="min-h-screen w-full bg-[#F5F1E9] paper-grain text-[#2A2622] selection:bg-[#6D7D63]/20">
      {stage === 'intro' && <IntroScreen onEnter={handleEnterGarden} />}

      {stage === 'garden' && (
        <GardenScreen
          labelState={labelState}
          justBloomedMap={justBloomedMap}
          onPeelLabel={handlePeelLabel}
          onProceedToEnding={handleProceedToEnding}
          onRestart={handleRestart}
        />
      )}

      {stage === 'ending' && (
        <EndingScreen labelState={labelState} onRestart={handleRestart} />
      )}
    </div>
  );
}
