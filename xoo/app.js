const $=(s)=>document.querySelector(s);
$('#menu').addEventListener('click',()=>$('#nav').classList.toggle('open'));
$('#nav').addEventListener('click',()=>$('#nav').classList.remove('open'));
$('#form').addEventListener('submit',(e)=>{e.preventDefault();const f=new FormData(e.target);const st=$('#status');
 if(!f.get('name').trim()||!f.get('contact').trim()||!f.get('msg').trim()){st.textContent='يرجى تعبئة كل الحقول.';st.style.color='#ff8a8a';return;}
 const list=JSON.parse(localStorage.getItem('requests')||'[]');list.push({name:f.get('name'),contact:f.get('contact'),msg:f.get('msg'),at:Date.now()});
 localStorage.setItem('requests',JSON.stringify(list));e.target.reset();st.textContent='تم حفظ طلبك في هذا المتصفح. للإرسال الفعلي يلزم ربط خدمة بريد.';st.style.color='#8be28b';});
