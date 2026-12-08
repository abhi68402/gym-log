// Gym Log moved to /greggy/. This worker replaces the old one, removes itself and reloads open pages into Greggy.
// It does not delete caches: Greggy on the same site uses the same cache names.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{await self.registration.unregister();for(const c of await self.clients.matchAll({type:'window'}))c.navigate('https://abhi68402.github.io/greggy/')})()));
