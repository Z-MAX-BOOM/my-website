// //本地歌曲
// import React, { useEffect, useRef } from 'react';

// export default function Root({children}: {children: React.ReactNode}) {
//   const playerRef = useRef<APlayer | null>(null);

//   useEffect(() => {
//     if (playerRef.current) return;

//     const container = document.createElement('div');
//     document.body.appendChild(container);

//     // @ts-ignore
//     playerRef.current = new APlayer({
//       container,
//       fixed: true, // 底部悬浮
//       lrcType:3,
//       audio: [
//         {
//           name: 'Ref_rain',
//           artist: 'Aimer',
//           url: '/music/Ref_rain.mp3',
//           cover: '/music/Ref_rain.jpg', // 封面
//           lrc:'/music/Ref_rain.lrc'  //歌词
//         },
//         {
//           name: '出现又离开(live)',
//           artist: '梁博',
//           url: '/music/出现又离开(live).mp3',
//           cover: '/music/出现又离开(live).jpg', // 封面
//           lrc:'/music/出现又离开(live).lrc'  //歌词
//         },
//         {
//           name: '曾经是情侣(Live)',
//           artist: '梁博',
//           url: '/music/曾经是情侣(Live).mp3',
//           cover: '/music/曾经是情侣(Live).jpg', // 封面
//           lrc:'/music/曾经是情侣(Live).lrc'  //歌词
//         },
//       ],
//     });

//     return () => {
//       playerRef.current?.destroy();
//     };
//   }, []);

//   return <>{children}</>;
// }


import React from 'react';
import BrowserOnly from '@docusaurus/BrowserOnly';

export default function Root({children}: {children: React.ReactNode}) {
  return (
    <>
      {children}
      <BrowserOnly>
        {() => (
          <meting-js
            server="netease"
            type="playlist"
            id="6818567263"
            fixed="true"
            autoplay="false"
            preload="none"
            theme="#2980b9"
          />
        )}
      </BrowserOnly>
    </>
  );
}
