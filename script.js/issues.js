
// API URL
const API_URL = "https://phi-lab-server.vercel.app/api/v1/lab/issues";

let allIssues = [];

// Load Issues when page loads
window.onload = async function () {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();

    allIssues = data.data;

    displayIssues(allIssues);
    document.getElementById("total-count").innerText = allIssues.length;
  } catch (error) {
    console.log("Error loading issues:", error);
  }
};

// Show Issues
function displayIssues(issues) {
  const container = document.getElementById("issues-container");
  container.innerHTML = "";
  console.log(issues);

  issues.forEach((issue) => {
    const card = document.createElement("div");

const borderColor = issue.priority === 'High' ? 'border-t-red-500' : 
  issue.priority === 'Medium' ? 'border-t-yellow-500' : 'border-t-purple-500';

card.onclick = () => openModal(issue);
card.className = `card bg-white shadow-sm border border-gray-100 border-t-4 ${borderColor} p-5 rounded-lg flex flex-col gap-3 cursor-pointer... `;


   
    
   card.innerHTML = `
    <div class="flex justify-between items-center mb-2">
  
    
        <span class="text-green-500"><i class="fa-solid fa-circle-check"></i></span>
        <span class="text-[10px] font-bold uppercase text-gray-400">${issue.priority || 'LOW'}</span>
    </div>
    <h2 class="font-bold text-gray-800 text-sm">${issue.title}</h2>
    <p class="text-xs text-gray-500 line-clamp-2 mt-1">${issue.description}</p>
   <div class="flex flex-wrap gap-2 my-1">
        <span class="flex items-center gap-1 bg-red-50 text-red-500 text-[9px] font-bold px-2 py-0.5 rounded border border-red-100">
            <span class="w-1 h-1 bg-red-500 rounded-full"></span> BUG
        </span>
        <span class="flex items-center gap-1 bg-orange-50 text-orange-500 text-[9px] font-bold px-2 py-0.5 rounded border border-orange-100">
            <span class="w-1 h-1 bg-orange-500 rounded-full"></span> HELP WANTED
        </span>
    </div>

    <div class="mt-auto pt-2 border-t border-gray-50 flex flex-col">
        <p class="text-[10px] text-gray-400">#1 by john_doe</p>
        <p class="text-[10px] text-gray-400">1/15/2024</p>
    </div>
`;

    container.appendChild(card);
  });
}

// Filter Issues

function filterIssues(type) {
    let filtered;
    
    if (type === "all") {
        filtered = allIssues; 
    } else {
        
        filtered = allIssues.filter((issue) => issue.status.toLowerCase() === type.toLowerCase());
    }

    
    displayIssues(filtered);

    
    const countElement = document.getElementById("total-count");
    if (countElement) {
        countElement.innerText = filtered.length;
    }
}

// Search Issues
document.getElementById("search").addEventListener("keyup", function () {
  const text = this.value.toLowerCase();

  const filtered = allIssues.filter((issue) =>
    issue.title.toLowerCase().includes(text)
  );

  displayIssues(filtered);
});

// model open 

function openModal(issue) {
    const modal = document.getElementById('issue-modal');
    const content = document.getElementById('modal-content');

    content.innerHTML = `
        <h2 class="text-2xl font-bold text-gray-800 mb-2">${issue.title}</h2>
        <div class="flex items-center gap-3 mb-6">
            <span class="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs font-bold uppercase">${issue.status}</span>
            <p class="text-sm text-gray-400 font-medium">Opened by Fahim Ahmed • 22/02/2026</p>
        </div>

        <div class="flex gap-2 mb-6">
            <span class="bg-red-50 text-red-500 text-[10px] px-2 py-1 rounded font-bold border border-red-100">● BUG</span>
            <span class="bg-orange-50 text-orange-500 text-[10px] px-2 py-1 rounded font-bold border border-orange-100">● HELP WANTED</span>
        </div>

        <p class="text-gray-600 text-sm leading-relaxed border-t border-b py-6 my-6 italic">
            "${issue.description}"
        </p>

        <div class="grid grid-cols-2 gap-8">
            <div>
                <p class="text-xs font-bold text-gray-400 uppercase mb-2">Assignee:</p>
                <p class="font-bold text-gray-700">Fahim Ahmed</p>
            </div>
            <div>
                <p class="text-xs font-bold text-gray-400 uppercase mb-2">Priority:</p>
                <span class="bg-red-500 text-white px-4 py-1 rounded text-xs font-bold uppercase">
                    ${issue.priority || 'HIGH'}
                </span>
            </div>
        </div>
    `;

    modal.classList.remove('hidden');
    modal.classList.add('flex');
}


function closeModal() {
    const modal = document.getElementById('issue-modal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
}