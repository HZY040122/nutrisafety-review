/* 过程示意图：节点图（分步高亮） */
(function () {
  const N = (id, x, y, label, c, w) => ({ id, x, y, label, c: c || '', w: w || 200 });
  const G = {
    haccp: { title: 'HACCP 的七项原理与前提计划', W: 720, H: 470,
      nodes: [N('B1',150,420,'GMP\n（良好生产规范）','blue',200),N('B2',400,420,'SSOP\n（卫生标准操作程序）','blue',220),
        N('P1',150,50,'① 危害分析\n确定预防措施'),N('P2',150,150,'② 确定关键控制点\nCCP'),N('P3',150,250,'③ 建立关键限值'),
        N('P4',420,250,'④ 建立监控程序'),N('P5',420,150,'⑤ 建立纠偏措施','warn'),N('P6',420,50,'⑥ 建立验证程序'),
        N('P7',640,50,'⑦ 记录保持\n和文件制度','good',150)],
      edges: [['P1','P2'],['P2','P3'],['P3','P4'],['P4','P5','偏离关键限值'],['P5','P6'],['P6','P7'],['B1','B2'],['B2','P3','前提计划',1]],
      steps: [
        { n: ['B1','B2'], e: [6], t: 'GMP 和 SSOP 是食品企业的基础条件（前提计划）。GMP 对厂房、设备、人员、原料和过程提出要求；SSOP 规定水、接触面、交叉污染、洗手、化学品、人员健康和虫害控制等卫生操作。' },
        { n: ['P1','P2','P3'], e: [0,1], t: '先进行危害分析，判断哪些是显著危害；对能预防、消除或降到可接受水平的步骤设为关键控制点（CCP），再为每个 CCP 确定关键限值（如温度、时间、pH）。' },
        { n: ['P4','P5'], e: [2,3], t: '按计划监控 CCP 是否处于受控状态；一旦监控显示偏离关键限值，立即采取纠偏措施，处理问题产品并恢复控制。' },
        { n: ['P6','P7'], e: [4,5], t: '用验证程序确认 HACCP 计划有效、被正确执行；所有监控、纠偏、验证都要记录并保存，便于追溯。' },
        { n: [], e: [], t: '三者关系：GMP 和 SSOP 是基础，HACCP 是在此基础上对显著危害进行重点控制的预防性体系。' } ] },
    risk: { title: '风险分析：评估、管理与交流', W: 720, H: 420,
      nodes: [N('A1',140,50,'危害识别'),N('A2',140,150,'危害特征描述\n（剂量—反应关系）'),N('A3',140,260,'暴露评估'),N('A4',140,370,'风险特征描述','warn'),
        N('M',430,200,'风险管理\n标准、限量、监测、召回、许可','blue',260),N('C',430,370,'风险交流\n政府、专家、企业、消费者、媒体','good',260),
        N('T',590,60,'毒性指标：LD50、NOAEL\nADI = NOAEL ÷ 安全系数','',220)],
      edges: [['A1','A2'],['A2','A3'],['A3','A4'],['A4','M','科学依据'],['M','C'],['A4','C'],['T','A2','',1]],
      steps: [
        { n: ['A1','A2','T'], e: [0,6], t: '风险评估第一步判断食品中存在何种危害（危害识别），第二步分析毒性特点和剂量—反应关系（危害特征描述），常用 LD50、NOAEL，据此推出 ADI。' },
        { n: ['A3','A4'], e: [1,2], t: '暴露评估估计人群通过食品摄入危害物的量、频率和时间；风险特征描述综合毒性和暴露资料，说明风险大小和不确定性。' },
        { n: ['M'], e: [3], t: '风险管理根据评估结果制定标准、限量、监测、召回、许可和处罚等措施。《食品安全法》规定风险评估结果是制定标准和监管的科学依据。' },
        { n: ['C'], e: [4,5], t: '风险交流在各方之间及时交换风险信息，既不隐瞒风险，也不夸大风险。' } ] },
    tox4: { title: '食品安全性毒理学评价的四个阶段', W: 720, H: 330,
      nodes: [N('S1',110,60,'第一阶段\n急性毒性试验（LD50）','blue',190),N('S2',360,60,'第二阶段\n遗传毒性、致畸、\n短期喂养试验','blue',200),
        N('S3',610,60,'第三阶段\n亚慢性（90 天）、\n繁殖、代谢试验','blue',200),N('S4',610,220,'第四阶段\n慢性毒性试验\n（含致癌试验）','warn',200),
        N('R',300,240,'得出 NOAEL → 制定 ADI\n→ 制定限量标准','good',260)],
      edges: [['S1','S2'],['S2','S3'],['S3','S4'],['S4','R'],['S3','R','',1]],
      steps: [
        { n: ['S1'], e: [], t: '第一阶段：急性毒性试验，求 LD50，判断急性毒性大小；LD50 越小毒性越强。' },
        { n: ['S2'], e: [0], t: '第二阶段：遗传毒性试验（如鼠伤寒沙门氏菌回复突变试验）、传统致畸试验和短期（30 天）喂养试验，判断有无致突变、致畸作用。' },
        { n: ['S3'], e: [1], t: '第三阶段：亚慢性毒性（90 天喂养）、繁殖和代谢试验，了解长期接触的毒性和靶器官。' },
        { n: ['S4','R'], e: [2,3,4], t: '第四阶段：慢性毒性试验（含致癌试验）。最终得到 NOAEL，除以安全系数（一般 100）得到 ADI，据此制定限量标准。中国依据 GB 15193 系列标准。' } ] },
    protein: { title: '食物蛋白质营养价值的评价指标', W: 720, H: 420,
      nodes: [N('A',120,60,'蛋白质含量\n总氮 × 6.25','blue',180),N('B',120,190,'消化率\n表观 / 真消化率','blue',180),
        N('C1',400,60,'生物价 BV\n储留氮 / 吸收氮 × 100'),N('C2',400,160,'净利用率 NPU\n= 消化率 × 生物价'),N('C3',400,260,'功效比值 PER\n每克蛋白质增重'),
        N('C4',400,370,'氨基酸评分 AAS\n比值最低者 = 评分','warn',220),N('D',640,370,'PDCAAS\n= AAS × 真消化率','good',150)],
      edges: [['A','B'],['B','C1','生物评价法'],['B','C2'],['B','C3'],['B','C4','化学评价法'],['C4','D']],
      steps: [
        { n: ['A','B'], e: [0], t: '评价食物蛋白质先看含量（营养价值的基础），再看消化率：表观消化率 =（摄入氮 − 粪氮）/ 摄入氮；真消化率还要扣除粪代谢氮。' },
        { n: ['C1','C2','C3'], e: [1,2,3], t: '生物评价法：生物价反映吸收后被利用的程度；净利用率同时考虑消化和利用；功效比值用幼年动物增重衡量蛋白质用于生长的效率。' },
        { n: ['C4','D'], e: [4,5], t: '化学评价法：氨基酸评分把各必需氨基酸与参考模式比较，比值最低的是第一限制氨基酸，其比值就是评分；再乘真消化率得到 PDCAAS。2026 年简答考过公式、步骤和用途。' } ] },
    botulism: { title: '肉毒梭菌食物中毒：从食品到症状', W: 600, H: 470,
      nodes: [N('F',130,60,'家庭自制发酵豆、谷类制品\n罐头、腊肉','',240),N('E',130,180,'密封、缺氧、低酸\n芽孢萌发、产毒','',240),N('T',440,180,'肉毒毒素（外毒素）\n不耐热：煮沸 10～20 min 破坏','red',270),
        N('M',440,300,'抑制神经末梢释放乙酰胆碱','',270),N('S',440,410,'运动神经麻痹\n眼睑下垂、复视、吞咽困难\n严重时呼吸肌麻痹','warn',270),
        N('X',440,60,'救治：多价抗肉毒毒素血清\n预防：充分加热、严格杀菌','good',270)],
      edges: [['F','E'],['E','T'],['T','M'],['M','S'],['X','T','',1]],
      steps: [
        { n: ['F','E'], e: [0], t: '肉毒梭菌是革兰阳性、严格厌氧、产芽孢的杆菌。家庭自制的发酵豆、谷类制品和密封食品提供了缺氧环境，芽孢萌发并产生毒素。芽孢耐热，需高压灭菌。' },
        { n: ['T'], e: [1], t: '肉毒毒素是外毒素（神经毒素），毒性极强，但不耐热，80 ℃ 30 分钟或煮沸 10～20 分钟可破坏。2026 年选择题的错误选项就是"以内毒素产生为主"。' },
        { n: ['M','S'], e: [2,3], t: '毒素抑制乙酰胆碱释放，引起运动神经麻痹：眼肌、咽肌麻痹，严重时呼吸麻痹；体温一般正常，意识清楚。' },
        { n: ['X'], e: [4], t: '特效治疗是尽早注射多价抗肉毒毒素血清；预防重点是原料清洗、严格杀菌、自制食品食前充分加热。' } ] },
    acrylamide: { title: '丙烯酰胺的形成与控制', W: 820, H: 330,
      nodes: [N('R1',100,60,'还原糖','blue',150),N('R2',100,170,'天门冬酰胺','blue',150),N('H',370,115,'120 ℃ 以上煎、炸、烤\n低水分 → 美拉德反应','warn',240),
        N('A',370,260,'丙烯酰胺\n神经毒性、潜在致癌（2A）','red',240),N('C',680,115,'控制：低糖原料\n不低温贮存马铃薯、浸泡焯水\n控温控时、不焦糊','good',260)],
      edges: [['R1','H'],['R2','H'],['H','A'],['C','H','',1]],
      steps: [
        { n: ['R1','R2','H'], e: [0,1], t: '富含淀粉的食品（薯条、薯片、饼干、面包皮、咖啡）在高温低水分条件下，还原糖与天门冬酰胺发生美拉德反应。' },
        { n: ['A'], e: [2], t: '生成丙烯酰胺，有神经毒性，被 IARC 列为 2A 类（很可能致癌）。温度越高、时间越长、颜色越深，含量越高。' },
        { n: ['C'], e: [3], t: '控制：选还原糖低的原料，马铃薯不在 8 ℃ 以下贮藏；浸泡、焯水或用天门冬酰胺酶；油温不超过 175 ℃，避免焦糊；合理膳食。' } ] },
    bioacc: { title: '生物富集与生物放大', W: 720, H: 320,
      nodes: [N('W',85,160,'水体 / 土壤\n低浓度','blue',150),N('P',290,160,'浮游生物','',120),N('F1',450,160,'小鱼','',100),N('F2',635,160,'大型肉食鱼','',140),N('H',635,50,'人\n（食物链顶端）','red',140),
        N('X',350,270,'POPs 特点：难降解、长距离迁移、\n脂溶性强、生物蓄积、高毒性','warn',300)],
      edges: [['W','P','富集'],['P','F1'],['F1','F2','放大'],['F2','H']],
      steps: [
        { n: ['W','P'], e: [0], t: '生物富集：生物从环境中摄取低浓度的化学物质，使体内浓度超过环境浓度。' },
        { n: ['F1','F2','H'], e: [1,2,3], t: '生物放大：污染物沿食物链由低营养级向高营养级逐级升高。人处于食物链顶端，受害最大。典型物质：甲基汞、DDT、二噁英、多氯联苯。' },
        { n: ['X'], e: [], t: '持久性有机污染物最容易发生生物富集，因为它难降解、脂溶性强、可在脂肪中长期蓄积。2026 年这两个词都考了名解。' } ] },
    calcium: { title: '老年人钙和维生素 D 不足的机制（王爷爷案例）', W: 810, H: 340,
      nodes: [N('O1',120,50,'胃酸减少\n肠钙吸收下降'),N('O2',120,160,'皮肤合成 VD 下降\n户外活动少'),N('O3',120,270,'肾脏活化 VD 能力下降'),
        N('D',400,160,'钙和维生素 D 不足','red',200),N('B',400,280,'骨量减少、骨矿化不足\n→ 骨质疏松 / 骨软化','warn',230),
        N('S',680,280,'骨痛，负重后加重\n夜间疼痛、抽筋','warn',220),N('G',680,80,'膳食指导\n奶 300～500 g、豆腐、虾皮\n海鱼、蛋黄、晒太阳补 VD\n控盐、少浓茶咖啡、适度运动','good',230)],
      edges: [['O1','D'],['O2','D'],['O3','D'],['D','B'],['B','S'],['G','D','',1]],
      steps: [
        { n: ['O1','O2','O3','D'], e: [0,1,2], t: '老年人生理变化：胃酸分泌减少，肠钙吸收率下降；皮肤合成维生素 D 的能力下降、户外活动少；肾脏把维生素 D 活化为 1,25-(OH)₂D₃ 的能力下降。' },
        { n: ['B','S'], e: [3,4], t: '结果是骨量减少、骨矿化不足，出现骨质疏松或骨软化：骨痛，负重后加重；血钙偏低使神经肌肉兴奋性升高，夜间易抽筋。' },
        { n: ['G'], e: [5], t: '膳食指导：奶类、豆制品、虾皮、深绿叶菜补钙；海鱼、蛋黄和晒太阳补维生素 D；控盐，少喝浓茶咖啡和碳酸饮料；少量多餐；适度负重运动，防跌倒。' } ] },
  };
  const COL = { '': ['var(--surface)','var(--line)'], blue: ['var(--c-blue)','var(--c-blue-b)'], warn: ['var(--c-warn)','var(--c-warn-b)'], red: ['var(--c-red)','var(--c-red-b)'],
    good: ['var(--c-good)','var(--c-good-b)'], green: ['var(--c-green)','var(--c-green-b)'], olive: ['var(--c-olive)','var(--c-olive-b)'], brown: ['var(--c-brown)','var(--c-brown-b)'],
    purple: ['var(--c-purple)','var(--c-purple-b)'], pink: ['var(--c-pink)','var(--c-pink-b)'] };
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  function box(n) { const lines = n.label.split('\n'); return { w: n.w, h: 22 + lines.length * 18, lines }; }
  function edgePts(a, b) {
    const A = box(a), B = box(b);
    const clip = (n, bx, dx, dy) => { const sx = (bx.w / 2 + 6) / Math.abs(dx || 1e-9), sy = (bx.h / 2 + 6) / Math.abs(dy || 1e-9); const s = Math.min(sx, sy); return [n.x + dx * s, n.y + dy * s]; };
    const dx = b.x - a.x, dy = b.y - a.y;
    const p1 = clip(a, A, dx, dy), p2 = clip(b, B, -dx, -dy);
    return [p1, p2];
  }
  function svgGraph(g, step) {
    const act = step == null ? null : g.steps[step];
    const byId = Object.fromEntries(g.nodes.map(n => [n.id, n])); let labs = '';
    let s = `<svg viewBox="0 0 ${g.W} ${g.H}" class="dg" role="img" aria-label="${esc(g.title)}"><defs><marker id="ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--muted)"/></marker><marker id="ar2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--accent)"/></marker></defs>`;
    g.edges.forEach((e, i) => {
      const [f, t, lab, dash] = e; const A = byId[f], B = byId[t];
      let [[x1, y1], [x2, y2]] = edgePts(A, B);
      const on = act && act.e.includes(i); const dim = act && !on;
      const rev = g.edges.some(o => o[0] === t && o[1] === f);
      let path, lx, ly;
      if (rev) { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2, nx = -(y2 - y1), ny = x2 - x1, L = Math.hypot(nx, ny) || 1, k = 22; const cx = mx + nx / L * k, cy = my + ny / L * k; path = `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`; lx = cx; ly = cy; }
      else { path = `M${x1},${y1} L${x2},${y2}`; lx = (x1 + x2) / 2; ly = (y1 + y2) / 2; }
      s += `<path d="${path}" fill="none" stroke="${on ? 'var(--accent)' : 'var(--muted)'}" stroke-width="${on ? 2.4 : 1.4}" ${dash ? 'stroke-dasharray="5 4"' : ''} marker-end="url(#${on ? 'ar2' : 'ar'})" opacity="${dim ? .25 : 1}"/>`;
      if (lab) labs += `<text x="${lx}" y="${ly - 5}" text-anchor="middle" class="dgl halo" opacity="${dim ? .3 : 1}">${esc(lab)}</text>`;
    });
    g.nodes.forEach(n => {
      const b = box(n), [bg, bd] = COL[n.c] || COL[''];
      const on = act && act.n.includes(n.id); const dim = act && !on && act.n.length;
      s += `<g opacity="${dim ? .32 : 1}"><rect x="${n.x - b.w / 2}" y="${n.y - b.h / 2}" width="${b.w}" height="${b.h}" rx="9" fill="${bg}" stroke="${on ? 'var(--accent)' : bd}" stroke-width="${on ? 2.6 : 1.2}"/>`;
      b.lines.forEach((l, i) => { s += `<text x="${n.x}" y="${n.y - (b.lines.length - 1) * 9 + i * 18 + 5}" text-anchor="middle" class="dgt${i ? ' sm' : ''}">${esc(l)}</text>`; });
      s += '</g>';
    });
    return s + labs + '</svg>';
  }
  /* ---------- 吸附等温线 ---------- */
  const CH = {};
  window.DG = {
    list: () => Object.keys(G).map(k => ({ id: k, title: G[k].title })).concat(Object.keys(CH).map(k => ({ id: k, title: CH[k].title }))),
    title: id => (G[id] || CH[id] || {}).title,
    mount(el, id) {
      if (CH[id]) {
        const c = CH[id]; let a = .5;
        el.innerHTML = `<div class="dgwrap">${c.render(a)}</div><label class="dgr"><span>拖动查看不同 Aw</span><input type="range" min="0.02" max="0.98" step="0.01" value="0.5" aria-label="水分活度"></label><p class="dgi"></p>`;
        const inp = el.querySelector('input'), info = el.querySelector('.dgi'), w = el.querySelector('.dgwrap');
        const up = () => { a = +inp.value; w.innerHTML = c.render(a); info.textContent = c.info(a); };
        inp.oninput = up; up(); return;
      }
      const g = G[id]; if (!g) { el.textContent = '没有找到这张图。'; return; }
      let st = -1;
      el.innerHTML = `<div class="dgwrap"></div><div class="dgnav"><button class="btn sm" data-a="prev">上一步</button><span class="dgc"></span><button class="btn sm pri" data-a="next">下一步</button><button class="btn sm ghost" data-a="all">看全图</button></div><p class="dgi"></p>`;
      const w = el.querySelector('.dgwrap'), info = el.querySelector('.dgi'), cnt = el.querySelector('.dgc');
      const draw = () => { w.innerHTML = svgGraph(g, st < 0 ? null : st); cnt.textContent = st < 0 ? `共 ${g.steps.length} 步` : `第 ${st + 1} / ${g.steps.length} 步`; info.textContent = st < 0 ? '点"下一步"按顺序看机理，每一步会高亮相关环节。' : g.steps[st].t; };
      el.querySelector('.dgnav').onclick = e => { const a = e.target.dataset.a; if (!a) return; if (a === 'next') st = Math.min(g.steps.length - 1, st + 1); if (a === 'prev') st = Math.max(-1, st - 1); if (a === 'all') st = -1; draw(); };
      draw();
    }
  };
})();
