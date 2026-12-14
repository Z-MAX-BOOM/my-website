---
sidebar_position: 3
---

# 利用meting实现网易云歌单播放

1. 感谢[祈杰](https://qijieya.cn/authors/tangqijie)大佬提供的meting api，会员歌曲可以直接播放了

   api地址

   ```
   https://api.qijieya.cn/meting/
   ```

2. 更改`Root.tsx`

   ```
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
               id="6818567263" //歌单id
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
   ```

3. 新建`static/js/meting-config.js`

   ```
   var meting_api = 'https://api.qijieya.cn/meting/?server=:server&type=:type&id=:id&auth=:auth&r=:r';
   ```

4. 修改`docusaurus.config.ts`

   ```
   stylesheets: [
     {
       href: 'https://cdn.jsdelivr.net/npm/aplayer/dist/APlayer.min.css',
     },
   ],
   
   scripts: [
     {
       src: 'https://cdn.jsdelivr.net/npm/aplayer/dist/APlayer.min.js',
     },
     {
       src: '/js/meting-config.js',
     },
     {
       src: 'https://cdn.jsdelivr.net/npm/meting@2/dist/Meting.min.js',
     },
   ],
   
   ```

   