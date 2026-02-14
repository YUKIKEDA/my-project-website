import React from 'react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';

export type ZoomProps = {
  /** ズーム可能な子要素（SVGや画像など） */
  children: React.ReactNode;
};

/**
 * 拡大縮小・平行移動可能なラッパーコンポーネント。
 * 巨大なSVGや画像を記事内で快適に閲覧できるようにする。
 *
 * 使い方（MDX）:
 *   import Zoom from '@site/src/components/Zoom';
 *   <Zoom>
 *     <img src={require('./img/diagram.svg').default} alt="図" style={{width: '100%'}} />
 *   </Zoom>
 */
export default function Zoom({ children }: ZoomProps): React.ReactElement {
  return (
    <div
      style={{
        background: '#f5f5f5',
        overflow: 'hidden',
        borderRadius: '8px',
        position: 'relative',
        minHeight: '200px',
      }}
    >
      <TransformWrapper
        initialScale={1}
        minScale={0.5}
        maxScale={4}
        wheel={{ step: 0.1 }}
      >
        {({ zoomIn, zoomOut, resetTransform }) => (
          <>
            <div
              style={{
                position: 'absolute',
                top: '8px',
                left: '8px',
                zIndex: 10,
                display: 'flex',
                gap: '4px',
              }}
            >
              <button
                type="button"
                onClick={() => zoomIn()}
                style={{
                  padding: '4px 8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
                aria-label="拡大"
              >
                +
              </button>
              <button
                type="button"
                onClick={() => zoomOut()}
                style={{
                  padding: '4px 8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                }}
                aria-label="縮小"
              >
                −
              </button>
              <button
                type="button"
                onClick={() => resetTransform()}
                style={{
                  padding: '4px 8px',
                  cursor: 'pointer',
                  fontSize: '12px',
                }}
                aria-label="リセット"
              >
                Reset
              </button>
            </div>

            <TransformComponent wrapperStyle={{ width: '100%', height: '100%' }}>
              {children}
            </TransformComponent>
          </>
        )}
      </TransformWrapper>
    </div>
  );
}
