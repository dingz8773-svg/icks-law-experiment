const jsPsych = initJsPsych({
  // Download CSV at the end and also show on screen
  on_finish: () => {
    jsPsych.data.get().localSave('csv', 'hicks_law_results.csv');
    jsPsych.data.displayData();
  },
});

// Define the full 7-stimulus set with keys
const fullStimuliSet = [
  { shape: 'circle', key: 'a' },
  { shape: 'square', key: 's' },
  { shape: 'triangle', key: 'd' },
  { shape: 'diamond', key: 'f' },
  { shape: 'star', key: 'g' },
  { shape: 'hexagon', key: 'h' },
  { shape: 'heart', key: 'j' },
];

function getStimulusHTML(shapeName) {
  return `<div class="stimulus ${shapeName}"></div>`;
}

function createHickBlock(numChoices, repetitions, showFeedback = false) {
  const currentSet = fullStimuliSet.slice(0, numChoices);

  const timelineVars = currentSet.map((item) => ({
    stimulus: getStimulusHTML(item.shape),
    correct_key: item.key,
    n_choices: numChoices,
  }));

  const trial = {
    type: jsPsychHtmlKeyboardResponse,
    stimulus: jsPsych.timelineVariable('stimulus'),
    choices: ['a', 's', 'd', 'f', 'g', 'h', 'j'],
    data: {
      task: showFeedback ? 'practice' : 'response',
      n: jsPsych.timelineVariable('n_choices'),
      correct_response: jsPsych.timelineVariable('correct_key'),
    },
    post_trial_gap: showFeedback ? 0 : 1000,
    on_finish: (data) => {
      data.is_correct = jsPsych.pluginAPI.compareKeys(
        data.response,
        data.correct_response
      );
    },
  };

  // 如果需要反馈，添加反馈页面
  const trialTimeline = [trial];
  if (showFeedback) {
    const feedback = {
      type: jsPsychHtmlKeyboardResponse,
      stimulus: () => {
        const lastTrial = jsPsych.data.get().last(1).values()[0];
        if (lastTrial.is_correct) {
          return '<p style="color: green; font-size: 24px;">✓ 正确!</p>';
        } else {
          const correctKey = lastTrial.correct_response.toUpperCase();
          return `<p style="color: red; font-size: 24px;">✗ 错误</p><p style="font-size: 18px;">正确按键是: <kbd>${correctKey}</kbd></p>`;
        }
      },
      choices: "NO_KEYS",
      trial_duration: 800,
    };
    trialTimeline.push(feedback);
  }

  return {
    timeline: trialTimeline,
    timeline_variables: timelineVars,
    randomize_order: true,
    repetitions: Math.ceil(repetitions / numChoices),
  };
}

// 生成按键说明HTML
function getKeyInstructions(numChoices) {
  const shapeNames = {
    circle: '圆形 ●',
    square: '方形 ■',
    triangle: '三角形 ▲',
    diamond: '菱形 ◆',
    star: '星形 ★',
    hexagon: '六边形 ⬡',
    heart: '心形 ♥',
  };
  
  const currentSet = fullStimuliSet.slice(0, numChoices);
  let html = '<div style="text-align: left; max-width: 500px; margin: 0 auto; line-height: 2;">';
  currentSet.forEach(item => {
    html += `<p><strong>${shapeNames[item.shape]}</strong> → 按键 <kbd>${item.key.toUpperCase()}</kbd></p>`;
  });
  html += '</div>';
  return html;
}

const timeline = [];

// 欢迎页面
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <h2>希克定律实验</h2>
    <p>欢迎参加本次实验!</p>
    <p>按空格键继续</p>
  `,
  choices: [' '],
});

// 实验说明
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <h2>实验说明</h2>
    <div style="text-align: left; max-width: 600px; margin: 0 auto; line-height: 1.8;">
      <p><strong>实验目的:</strong>研究选择数量对反应时间的影响(希克定律)</p>
      <p><strong>实验流程:</strong></p>
      <ul>
        <li>练习阶段:熟悉按键规则,需连续答对6次才能进入正式实验</li>
        <li>正式实验:共3个阶段(3选项→5选项→7选项)</li>
        <li>每阶段约20次试验,中间可休息</li>
      </ul>
      <p><strong>注意事项:</strong></p>
      <ul>
        <li>请在安静环境下完成实验</li>
        <li>保持注意力集中</li>
        <li>尽可能又快又准确地反应</li>
      </ul>
    </div>
    <p style="margin-top: 30px;">按空格键查看按键说明</p>
  `,
  choices: [' '],
});

// 练习阶段(使用3选项,重复5次)
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<h2>练习阶段</h2><p>接下来将进行练习,熟悉按键规则</p><p>每次反应后会显示对错反馈</p><p><strong>需要连续答对6次才能进入正式实验</strong></p><p>按空格键开始</p>',
  choices: [' '],
});

// 练习阶段显示按键说明
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <h2>练习阶段按键说明</h2>
    ${getKeyInstructions(3)}
    <p style="margin-top: 30px;">按空格键开始练习</p>
  `,
  choices: [' '],
});

// 练习循环：连续6次正确才结束
const practiceLoop = {
  timeline: [createHickBlock(3, 3, true)],
  loop_function: () => {
    const practiceData = jsPsych.data.get().filter({ task: 'practice' }).last(6);
    if (practiceData.count() < 6) return true; // 不足6次，继续
    const allCorrect = practiceData.select('is_correct').values.every(val => val === true);
    return !allCorrect; // 未全对则继续
  },
};
timeline.push(practiceLoop);

timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: '<h2>练习结束</h2><p>恭喜！你已连续答对6次</p><p>准备好后,按空格键开始正式实验</p>',
  choices: [' '],
});

// 正式实验阶段
const stages = [
  { n: 3, name: '第一阶段(3选项)' },
  { n: 5, name: '第二阶段(5选项)' },
  { n: 7, name: '第三阶段(7选项)' },
];

stages.forEach((stage, index) => {
  // 每个阶段前的练习环节
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<h2>${stage.name} - 练习阶段</h2><p>接下来将进行${stage.name}的练习</p><p>每次反应后会显示对错反馈</p><p><strong>需要连续答对6次才能进入正式实验</strong></p><p>按空格键开始</p>`,
    choices: [' '],
  });

  // 练习阶段按键说明
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `
      <h2>${stage.name} - 练习按键说明</h2>
      ${getKeyInstructions(stage.n)}
      <p style="margin-top: 30px;">按空格键开始练习</p>
    `,
    choices: [' '],
  });

  // 练习循环：连续6次正确才结束
  const practiceLoop = {
    timeline: [createHickBlock(stage.n, 3, true)],
    loop_function: () => {
      const practiceData = jsPsych.data.get().filter({ task: 'practice' }).last(6);
      if (practiceData.count() < 6) return true; // 不足6次，继续
      const allCorrect = practiceData.select('is_correct').values.every(val => val === true);
      return !allCorrect; // 未全对则继续
    },
  };
  timeline.push(practiceLoop);

  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<h2>${stage.name} - 练习结束</h2><p>恭喜！你已连续答对6次</p><p>准备好后,按空格键开始正式实验</p>`,
    choices: [' '],
  });

  // 正式阶段按键说明
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `
      <h2>${stage.name} - 正式实验按键说明</h2>
      ${getKeyInstructions(stage.n)}
      <p style="margin-top: 30px;">请记住以上对应关系,按空格键继续</p>
    `,
    choices: [' '],
  });

  // 阶段开始提示
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<h2>${stage.name} - 正式实验</h2><p>准备好后按空格键开始</p>`,
    choices: [' '],
  });

  // 正式试验(不显示反馈)
  timeline.push(createHickBlock(stage.n, 20, false));

  // 阶段结束提示
  const isLastStage = index === stages.length - 1;
  timeline.push({
    type: jsPsychHtmlKeyboardResponse,
    stimulus: `<h3>阶段${index + 1}完成</h3><p>${
      isLastStage ? '实验即将结束,感谢您的参与!' : '休息一下,准备进入下一阶段'
    }</p><p>按空格继续</p>`,
    choices: [' '],
    post_trial_gap: 1000,
  });
});

// 实验完成页面
timeline.push({
  type: jsPsychHtmlKeyboardResponse,
  stimulus: `
    <h2>实验完成！</h2>
    <p>感谢您的参与！</p>
    <p>您的数据已导出为 CSV 文件：<strong>hicks_law_results.csv</strong></p>
    <p style="margin-top: 30px; line-height: 1.8;">
      <strong>下一步:</strong><br>
      1. 在下载文件夹中找到 hicks_law_results.csv<br>
      2. 打开 <a href="analyzer.html" style="color: #2196F3; text-decoration: none;">数据分析工具</a><br>
      3. 上传 CSV 文件即可查看分析结果
    </p>
  `,
  choices: "NO_KEYS",
  trial_duration: 3000,
  allow_blanks: true,
  allow_responses: true,
  response_ends_trial: false,
});

jsPsych.run(timeline);
