
function advance(button, targetId){
  const team = button.textContent;
  const parent = button.parentElement;
  parent.querySelectorAll('button').forEach(btn => btn.classList.remove('selected'));
  button.classList.add('selected');

  const target = document.getElementById(targetId);
  if(target){
    target.textContent = team;
  }
}

function resetBracket(){
  location.reload();
}

function openPlayerCard(name, pos, team, note){
  const modal = document.getElementById('playerModal');
  if(!modal) return;
  document.getElementById('modalName').textContent = name;
  document.getElementById('modalInfo').textContent = pos + ' · ' + team;
  document.getElementById('modalNote').textContent = note;
  modal.classList.add('open');
}

function closePlayerCard(){
  const modal = document.getElementById('playerModal');
  if(modal) modal.classList.remove('open');
}

function showArchive(id){
  document.querySelectorAll('.archive-panel').forEach(panel => panel.classList.remove('active'));
  document.querySelectorAll('.archive-btn').forEach(btn => btn.classList.remove('active'));
  const panel = document.getElementById(id);
  if(panel) panel.classList.add('active');
  if(event && event.target) event.target.classList.add('active');
}

function setLoser(clickedButton, targetId){
  const parent = clickedButton.parentElement;
  const buttons = Array.from(parent.querySelectorAll('button'));
  const loser = buttons.find(btn => btn !== clickedButton);
  const target = document.getElementById(targetId);
  if(target && loser){
    target.textContent = loser.textContent;
  }
}

function manualFill(targetId){
  const target = document.getElementById(targetId);
  if(!target) return;
  const current = target.textContent;
  const next = prompt('Enter team name:', current);
  if(next !== null && next.trim() !== ''){
    target.textContent = next.trim();
  }
}
