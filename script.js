// // Converter logic (separated)
// /*
//   Behavior:
//   - Accepts "HH" or "HH:MM" where HH is 00-23 and MM is 00-59
//   - Returns PST (UTC−8) 12-hour format string with AM/PM
//   - Warning: does NOT auto-apply DST
// */

// const milInput = document.getElementById('milInput');
// const convertBtn = document.getElementById('convertBtn');
// const resultText = document.getElementById('resultText');
// const nowBtn = document.getElementById('nowBtn');
// const clearBtn = document.getElementById('clearBtn');

// function parseMilitary(input){
//   if (!input) return null;
//   input = input.trim();
//   // Allow "HH" or "H" or "HH:MM"
//   let hhmm = input.split(':');
//   let hh = hhmm[0];
//   let mm = hhmm[1] ?? '00';
//   if (hh.length === 1) hh = '0' + hh;
//   // validate numeric
//   if (!/^\d{2}$/.test(hh) || !/^\d{2}$/.test(mm)) return null;
//   const h = parseInt(hh, 10);
//   const m = parseInt(mm, 10);
//   if (isNaN(h) || isNaN(m) || h < 0 || h > 23 || m < 0 || m > 59) return null;
//   return {h,m};
// }

// function toPstString(h, m){
//   // PST is UTC-8. But input is assumed to be local military hour (e.g., 00-23)
//   // For conversion here we treat the input as "24-hour clock" and simply map to 12-hour PST labels.
//   // (If user wants timezone shifting from another timezone, we could add that.)
//   let period = h >= 12 ? 'PM' : 'AM';
//   let hour12 = h % 12;
//   if (hour12 === 0) hour12 = 12;
//   const mm = String(m).padStart(2,'0');
//   return `${hour12}:${mm} ${period}`;
// }

// function convertAndShow(){
//   const parsed = parseMilitary(milInput.value);
//   if (!parsed){
//     resultText.textContent = 'Invalid input';
//     resultText.style.color = '#ff8b8b';
//     return;
//   }
//   const out = toPstString(parsed.h, parsed.m);
//   resultText.textContent = out;
//   resultText.style.color = '';
// }

// // Hook events
// convertBtn.addEventListener('click', convertAndShow);
// milInput.addEventListener('keydown', (e)=>{
//   if (e.key === 'Enter') convertAndShow();
// });

// clearBtn.addEventListener('click', ()=>{
//   milInput.value = '';
//   resultText.textContent = '—';
//   resultText.style.color = '';
// });

// // "Now" button uses system time (interpreted as local system time in 24h)
// nowBtn.addEventListener('click', ()=>{
//   const now = new Date();
//   const h = now.getHours();
//   const m = now.getMinutes();
//   // Fill input with HH:MM padded
//   milInput.value = String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0');
//   convertAndShow();
// });
