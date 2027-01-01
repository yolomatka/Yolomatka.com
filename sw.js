self.addEventListener("push",event=>{
  let data={};try{data=event.data?event.data.json():{}}catch(_){}
  const title=data.title||"YOLO MATKA Admin Alert";
  event.waitUntil(self.registration.showNotification(title,{
    body:data.body||"A new pending request needs review.",
    icon:"./favicon.ico",badge:"./favicon.ico",tag:data.tag||"yolo-admin-alert",
    data:{url:data.url||"admin.html"}
  }));
});
self.addEventListener("notificationclick",event=>{
  event.notification.close();
  const target=new URL(event.notification.data?.url||"admin.html",self.location.origin).href;
  event.waitUntil(clients.matchAll({type:"window",includeUncontrolled:true}).then(list=>{
    for(const client of list){if("focus" in client){client.navigate(target);return client.focus();}}
    return clients.openWindow(target);
  }));
});
