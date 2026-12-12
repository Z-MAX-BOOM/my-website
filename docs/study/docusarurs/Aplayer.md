---
sidebar_position: 2
---

# Aplayer音乐播放器

1. npm安装Aplayer

```
npm install aplayer
```

2. 修改docusaurus.config.ts文件
 ```
    stylesheets: [
       {
       // 新增 APlayer 样式
       "https://cdn.jsdelivr.net/npm/aplayer/dist/APlayer.min.css"
     ],
   
   //【新增顶层 scripts】与 presets / stylesheets 平级
     scripts: [
       {
         src: "https://cdn.jsdelivr.net/npm/aplayer/dist/APlayer.min.js",
         defer: true,
       },
     ],
 ```

3. 新建全局悬浮文件`/src/theme/Root.tsx`

```
import React, { useEffect, useRef } from 'react';

export default function Root({children}: {children: React.ReactNode}) {
  const playerRef = useRef<APlayer | null>(null);

  useEffect(() => {
    if (playerRef.current) return;

    const container = document.createElement('div');
    document.body.appendChild(container);

    // @ts-ignore
    playerRef.current = new APlayer({
      container,
      fixed: true, // 底部悬浮
      lrcType:3,
      audio: [
        {
          name: 'Ref_rain',
          artist: 'Aimer',
          url: '/music/Ref_rain.mp3',
          cover: '/music/Ref_rain.jpg', // 封面
          lrc:'/music/Ref_rain.lrc'  //歌词
        },
        {
          name: '出现又离开(live)',
          artist: '梁博',
          url: '/music/出现又离开(live).mp3',
          cover: '/music/出现又离开(live).jpg', // 封面
          lrc:'/music/出现又离开(live).lrc'  //歌词
        },
        {
          name: '曾经是情侣(Live)',
          artist: '梁博',
          url: '/music/曾经是情侣(Live).mp3',
          cover: '/music/曾经是情侣(Live).jpg', // 封面
          lrc:'/music/曾经是情侣(Live).lrc'  //歌词
        },
      ],
    });

    return () => {
      playerRef.current?.destroy();
    };
  }, []);

  return <>{children}</>;
}
```

4. 在static文件夹里创建music文件夹，添加歌曲歌词和封面即可