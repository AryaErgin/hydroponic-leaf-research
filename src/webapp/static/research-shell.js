/* Shared navigation for the institutional workspace, account and guide. */
(() => {
 const icons={
  analysis:"M8 4H5a1 1 0 0 0-1 1v3m12-4h3a1 1 0 0 1 1 1v3M4 16v3a1 1 0 0 0 1 1h3m12-4v3a1 1 0 0 1-1 1h-3M8 12h8",
  growth:"M4 4v16h16M8 15l4-5 3 3 5-7",
  admin:"M12 22s7-3 7-8V5l-7-3-7 3v9c0 5 7 8 7 8zM9 12l2 2 4-4",
  account:"M5 21v-2a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v2M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z",
  guide:"M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1Zm0 0v14",
  university:"M3 10h18L12 4zM6 10v7m6-7v7m6-7v7M3 20h18",
  leaf:"M20 4c-8 0-14 4-14 10a5 5 0 0 0 5 5c6 0 9-6 9-15ZM4 21l9-9"
 };
 const icon=name=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+icons[name]+'"/></svg>';
 const el=id=>document.getElementById(id);
 function navLink(label,href,glyph){
  const node=document.createElement('a');node.href=href;node.innerHTML=icon(glyph);node.append(label);
  if(location.pathname===href)node.setAttribute('aria-current','page');
  else if(href==='/admin'&&['/users','/organizations'].includes(location.pathname))node.setAttribute('aria-current','location');
  return node;
 }
 function mount(state){
  const rail=el('workspace-rail'),nav=el('workspace-navigation'),aux=el('public-navigation'),user=state?.user;
  if(!rail||!nav)return;
  const active=user?.status==='ACTIVE'&&(user.email_verified_at||state.email_verification_deferred);
  const brand=document.querySelector('.workspace-topbar .emerald-brand');
  if(brand){brand.href=active?'/analyze':'/signin';if(!brand.querySelector('svg'))brand.insertAdjacentHTML('afterbegin',icon('leaf'));}
  rail.hidden=!active;
  if(aux){
   aux.hidden=!!active;
   aux.replaceChildren(navLink(user?'Account status':'Sign in',user?'/pending':'/signin','account'),navLink('Guide','/help','guide'));
  }
  if(!active)return;
  nav.replaceChildren(navLink('Analysis','/analyze','analysis'),navLink('Growth','/analyze#growth','growth'));
  if(['ORG_ADMIN','PLATFORM_ADMIN','PLATFORM_OWNER'].includes(user.role))nav.append(navLink('Admin','/admin','admin'));
  const account=document.createElement('details');account.className='account-links';
  const summary=document.createElement('summary');summary.innerHTML=icon('account')+'Account';
  if(['/institution','/profile'].includes(location.pathname))summary.setAttribute('aria-current','location');
  const links=document.createElement('div');
  links.append(navLink('My University','/institution','university'),navLink('Profile','/profile','account'));
  account.append(summary,links);nav.append(account,navLink('Guide','/help','guide'));
  el('workspace-organization').textContent=state.organization?.name||'Institution workspace';
 }
 window.EmeraldShell={mount};
 if(document.body.hasAttribute('data-load-workspace')){
  mount(null);
  fetch('/api/session',{credentials:'same-origin'}).then(response=>response.ok?response.json():null).then(mount).catch(()=>{});
 }
})();
