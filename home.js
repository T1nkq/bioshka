document.addEventListener('DOMContentLoaded', () => {
  const terminalBody = document.getElementById('terminal-body');
  const terminalWindow = document.getElementById('terminal');
  const video = document.getElementById("bg-video");
  const loader = document.getElementById("loader");
  const muteBtn = document.getElementById("mute-btn");
  const playIcon = document.getElementById("play");
  const pauseIcon = document.getElementById("pause");

  const promptText = "C:\\Users\\T1nkq>";
  let isLocked = false;

  muteBtn.addEventListener("click", () => {
    video.muted = !video.muted;
    playIcon.style.display = video.muted ? "none" : "block";
    pauseIcon.style.display = video.muted ? "block" : "none";
  });

  loader.addEventListener("click", async () => {
    loader.classList.add("hidden");
    terminalWindow.classList.add('visible');

    video.muted = false;
    await video.play().catch(() => { video.muted = true; video.play(); });
    playIcon.style.display = "block";
    pauseIcon.style.display = "none";
    
    await runInitialSequence();
  }, { once: true });
  
  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  async function typeText(element, text) {
    for (let i = 0; i < text.length; i++) {
      element.innerHTML += text[i];
      scrollToBottom();
      await sleep(20 + Math.random() * 30);
    }
  }

  function addLine(html, asOutput = false) {
    const line = document.createElement('div');
    if (asOutput) line.classList.add('output');
    line.classList.add('line');
    line.innerHTML = html;
    terminalBody.appendChild(line);
    scrollToBottom();
    return line;
  }
  
  function scrollToBottom() {
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  async function runInitialSequence() {
    isLocked = true;
    await sleep(500);
    const initialLine = addLine('');
    addLine( 'Microsoft Windows [Version 10.0.19045.6216]');
    addLine('(c) Microsoft Corporation. All rights reserved.');
    addLine('');
    
    await handleCommand('whoami', true);
    await handleCommand('contact', true);
    await handleCommand('help', true);

    isLocked = false;
    createInputPrompt();
  }

  function createInputPrompt() {
    const promptLine = document.createElement('div');
    promptLine.classList.add('prompt-line');

    const prompt = document.createElement('span');
    prompt.classList.add('prompt');
    prompt.textContent = promptText;

    const input = document.createElement('input');
    input.classList.add('terminal-input');
    input.type = 'text';
    
    promptLine.appendChild(prompt);
    promptLine.appendChild(input);
    terminalBody.appendChild(promptLine);

    input.focus();
    input.addEventListener('keydown', e => {
      if (e.key === 'Enter' && !isLocked) {
        const command = input.value.trim();
        promptLine.removeChild(input);
        promptLine.innerHTML += command;

        handleCommand(command, false);
      }
    });
  }


  async function handleCommand(command, isAuto) {
    isLocked = true;
    if (!isAuto) {
        addLine('');
    } else {
        const fakePrompt = addLine('');
        await typeText(fakePrompt, promptText + command);
        await sleep(500);
    }

    const commandArgs = command.toLowerCase().split(' ');
    const mainCommand = commandArgs[0];

    switch(mainCommand) {
      case 'whoami':
        addLine(`
<img src="ava.jpg" alt="Avatar" class="avatar">
<b>T1nkq</b>
System Architect | Digital Ghost
Status: <b style="color: #00ff26;">[ONLINE]</b>
        `, true);
        break;
      
      case 'dir':
        addLine(`
Volume in drive C has no label.
Volume Serial Number is FS0C-1337

Directory of C:\\Users\\T1nkq\\Projects

28/08/2025  12:00    &lt;DIR&gt;          .
28/08/2025  12:00    &lt;DIR&gt;          ..
28/08/2025  12:05    8,192          <b>Social_toolkit.py</b>
28/08/2025  12:10    2,048          <b>kernel_exploit.c</b>
2 File(s)    10 240 bytes
2 Dir(s)  369 587 064 832 bytes
        `, true);
        break;

      case 'help':
        addLine(`
For more information on a specific command, type HELP command-name
<b>WHOAMI</b>      Displays user information.
<b>DIR</b>         Displays a list of files and subdirectories in a directory.
<b>CLS</b>         Clears the screen.
<b>CONTACT</b>     Shows contact information.
<b>EXIT</b>        Quits the CMD.EXE program (closes tab).
        `, true);
        break;
      
      case 'contact':
        addLine(`
> <b>Telegram:</b> <a href="https://t.me/t1nkq" target="_blank">@t1nkq</a>
> <b>GitHub:</b>   <a href="https://github.com/T1nkq" target="_blank">github.com/t1nkq</a>
        `, true);
        break;
      
      case 'cls':
        terminalBody.innerHTML = '';
        break;

      case 'exit':
        addLine('Closing session...', true);
        await sleep(500);
        window.close();
        break;

      default:
        if (command) {
            addLine(`'${command}' is not recognized as an internal or external command, operable program or batch file.`, true);
        }
        break;
    }

    if (!isAuto) {
      isLocked = false;
      createInputPrompt();
    } else {
        addLine('');
    }
  }
});