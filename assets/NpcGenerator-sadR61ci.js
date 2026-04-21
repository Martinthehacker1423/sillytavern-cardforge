import{$ as e,A as t,C as n,M as r,T as i,a,d as o,f as s,h as c,j as l,l as u,m as ee,t as te,tt as d,x as f}from"./app-CCXcoXgk.js";import{a as p,i as m,n as h}from"./runtime-dom.esm-bundler-BWmlXZZT.js";import{t as ne}from"./card-D-0uEcmn.js";import{t as re}from"./api-JH9OYtWC.js";import{t as g}from"./card-context-C0SNvYQe.js";import{t as ie}from"./_plugin-vue_export-helper-B67ILkmu.js";import{t as _}from"./json-repair-DGDwrNxx.js";var ae={class:`page`},oe={class:`tabs`},se={class:`form-row`},ce={key:0,class:`card`},le={class:`card__body`},ue={class:`form-group`},de={class:`form-group`},v={class:`form-group`},y={class:`form-group`},b=[`disabled`],x={key:1,class:`card`},S={class:`card__body`},C={class:`form-row`},w={class:`form-group`},T={class:`form-group`},E={class:`form-row`},D={class:`form-group`},O={class:`form-group`},k={class:`form-group`},A={class:`form-group`},j={class:`form-group`},M={class:`form-group`},N={class:`form-group`},P={class:`form-group`},F=[`disabled`],I={class:`card`,style:{height:`100%`,"min-height":`500px`}},fe={class:`card__header flex-between`},L={key:0,class:`flex-row`},R={class:`card__body`,style:{"overflow-y":`auto`,"max-height":`calc(100vh - 280px)`}},z={key:0,class:`empty-state`},B={key:1,class:`empty-state`},V={class:`flex-between mb-md`},pe={class:`flex-row`},me={class:`toggle-label`},he=[`onUpdate:modelValue`],ge={class:`npc-result__keys`},_e={class:`npc-result__content selectable`},H=ie({__name:`NpcGenerator`,setup(ie){let H=ne(),U=re(),W=te(),G=r(`expand`),K=r(!1),q=r([]),J=r(1),Y=r(``),X=r(``),Z=r(`narrative`);f(()=>{let e=(H.cardData.description||``).toLowerCase(),t=(H.cardData.scenario||``).toLowerCase(),n=e+` `+t,r=H.worldEntries,i=r.length,a=r.some(e=>e.content&&e.content.length>200);[`修仙`,`仙`,`宗门`,`境界`,`灵力`,`灵石`,`丹`,`法术`,`武功`,`江湖`,`门派`,`修炼`,`元婴`,`金丹`,`炼气`].some(e=>n.includes(e))||i>30?Z.value=`resume`:i>10||a?Z.value=`detailed`:r.some(e=>e.content&&/[\w]+:/.test(e.content))?Z.value=`yaml`:Z.value=`narrative`});let Q=l({name:``,gender:``,age:``,role:``,personality:``,appearance:``,relationship:``,extra:``});function $(){return Z.value===`yaml`?`使用YAML结构化格式描述（姓名、年龄、身份、外貌、性格、背景、说话方式等字段）`:Z.value===`detailed`?`使用多维度分离描写格式（分【外表维度】【身份维度】【性格维度】【互动模式】等段落）`:Z.value===`resume`?`使用人生履历法：按人生阶段（童年0-7→青少年8-15→当前）描述经历，然后列出核心特质、条件特质（特定场景触发）、隐性特征。让AI更容易维持人设并推断行为逻辑`:`使用自然语言叙述体描述角色`}async function ve(){if(!U.isConfigured){W.toastError(`请先在 API 设置中配置 API Key`);return}K.value=!0;try{let e=g(H),t=await _(U,[{role:`system`,content:`你是一个角色创作专家，擅长为SillyTavern创建有深度的NPC角色。始终输出合法的JSON格式。`},{role:`user`,content:`你是一个专业的SillyTavern角色卡NPC创作者。请生成${J.value}个原创NPC角色。

【已有角色卡信息】
${e}

${Y.value?`额外世界观补充：${Y.value}`:``}
${X.value?`角色类型偏好：${X.value}`:``}

${$()}

要求：
1. 每个角色需要包含：外貌特征、核心性格（含矛盾点）、背景故事、说话方式、与{{user}}的关系
2. 角色要有深度和矛盾性，不要写"完美"的角色
3. 给每个角色想2-3个可以作为世界书关键词的名字/称呼
4. 每个角色描述300-600字

请严格按以下JSON格式输出（确保是合法JSON数组）：
[
  {
    "name": "角色名",
    "keys": ["全名", "昵称", "称号"],
    "content": "角色完整描述内容"
  }
]

只输出JSON，不要其他文字。`}],{temperature:.9});q.value=t.map(e=>({...e,selected:!0})),W.toastSuccess(`成功生成 ${t.length} 个NPC`)}catch(e){W.toastError(`生成失败: ${e.message}`)}finally{K.value=!1}}async function ye(){if(!U.isConfigured){W.toastError(`请先在 API 设置中配置 API Key`);return}K.value=!0;try{q.value=(await _(U,[{role:`system`,content:`你是一个角色创作专家。始终输出合法的JSON格式。`},{role:`user`,content:`你是一个专业的SillyTavern角色卡NPC创作者。请根据以下关键信息扩写一个完整的NPC角色描述。

关键信息：
${Object.entries(Q).filter(([e,t])=>t).map(([e,t])=>`${{name:`姓名`,gender:`性别`,age:`年龄`,role:`身份/职业`,personality:`性格关键词`,appearance:`外貌要点`,relationship:`与{{user}}的关系`,extra:`额外信息`}[e]||e}：${t}`).join(`
`)}

【已有角色卡信息】
${g(H)}

${Y.value?`额外世界观补充：${Y.value}`:``}

${$()}

要求：
1. 基于给定的关键信息扩写，与已有世界观保持一致，保持一致性
2. 补充外貌细节、性格矛盾点、背景故事、说话方式和习惯动作
3. 角色要有深度，不要过于完美
4. 描述300-600字

请严格按以下JSON格式输出：
[
  {
    "name": "${Q.name}",
    "keys": ["全名", "可能的昵称或称号"],
    "content": "完整角色描述"
  }
]

只输出JSON，不要其他文字。`}],{temperature:.8})).map(e=>({...e,selected:!0})),W.toastSuccess(`角色生成完成`)}catch(e){W.toastError(`生成失败: ${e.message}`)}finally{K.value=!1}}function be(){let e=q.value.filter(e=>e.selected);if(e.length===0){W.toastWarning(`请至少选中一个NPC`);return}let t=0;for(let n of e){let e=H.addWorldEntry();e.comment=n.name,e.keys=n.keys||[n.name],e.content=n.content,e.constant=!1,e.enabled=!0,e.position=`before_char`,e.insertion_order=60,t++;let r=H.addWorldEntry();r.comment=`${n.name}-关键信息`,r.keys=n.keys||[n.name],r.content=`【${n.name}关键信息】请保持${n.name}的核心人设和说话方式一致。`,r.constant=!1,r.enabled=!0,r.position=`before_char`,r.insertion_order=200,r.extensions.depth=4,t++}if(e.length>1){let n=H.addWorldEntry();n.comment=`角色列表`,n.content=`存在以下主要角色：
`+e.map(e=>`  ${e.name}: ${(e.content||``).slice(0,50)}...`).join(`
`),n.constant=!0,n.enabled=!0,n.position=`before_char`,n.insertion_order=300,n.extensions.depth=2,t++}W.toastSuccess(`已注入 ${t} 条世界书条目（含详情+关键信息+角色列表）`)}return(r,l)=>(n(),s(`div`,ae,[l[41]||=ee(`<div class="page__header" data-v-92f22f96><h1 data-v-92f22f96>NPC 生成器</h1><p data-v-92f22f96>用 AI 全自动生成或根据关键信息扩写 NPC，一键注入世界书</p></div><div class="card mb-md" data-v-92f22f96><div class="card__body hint" style="line-height:1.8;" data-v-92f22f96> NPC 是世界书里的配角，由 AI 扮演。每个 NPC 会生成一条世界书条目，当对话中提到 NPC 的名字时自动触发。<br data-v-92f22f96> · <strong data-v-92f22f96>全自动生成</strong> — 只需描述世界观，AI 自动创造角色<br data-v-92f22f96> · <strong data-v-92f22f96>关键信息扩写</strong> — 你给出名字、性别等基本信息，AI 补充完整设定<br data-v-92f22f96> · 生成后点「注入世界书」就会自动创建世界书条目，关键词自动设好 </div></div>`,2),u(`div`,oe,[u(`div`,{class:e([`tabs__item`,{active:G.value===`auto`}]),onClick:l[0]||=e=>G.value=`auto`},`全自动生成`,2),u(`div`,{class:e([`tabs__item`,{active:G.value===`expand`}]),onClick:l[1]||=e=>G.value=`expand`},`关键信息扩写`,2)]),u(`div`,se,[u(`div`,null,[G.value===`auto`?(n(),s(`div`,ce,[l[23]||=u(`div`,{class:`card__header`},[u(`h3`,null,`自动生成设置`)],-1),u(`div`,le,[u(`div`,ue,[l[18]||=u(`label`,null,`生成数量`,-1),t(u(`select`,{class:`select`,"onUpdate:modelValue":l[2]||=e=>J.value=e},[...l[17]||=[u(`option`,{value:1},`1 个`,-1),u(`option`,{value:3},`3 个`,-1),u(`option`,{value:5},`5 个`,-1)]],512),[[m,J.value,void 0,{number:!0}]])]),u(`div`,de,[l[19]||=u(`label`,null,`世界观/背景`,-1),t(u(`textarea`,{class:`textarea`,"onUpdate:modelValue":l[3]||=e=>Y.value=e,rows:`3`,placeholder:`描述NPC所在的世界背景，如：现代校园、修仙世界、赛博朋克城市...`},null,512),[[p,Y.value]])]),u(`div`,v,[l[20]||=u(`label`,null,`角色类型偏好`,-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[4]||=e=>X.value=e,placeholder:`如：女性角色、反派、商人、师傅...（可留空）`},null,512),[[p,X.value]])]),u(`div`,y,[l[22]||=u(`label`,null,`描述风格`,-1),t(u(`select`,{class:`select`,"onUpdate:modelValue":l[5]||=e=>Z.value=e},[...l[21]||=[u(`option`,{value:`narrative`},`叙述体（自然语言）`,-1),u(`option`,{value:`yaml`},`YAML 结构化`,-1),u(`option`,{value:`detailed`},`多维度分离`,-1),u(`option`,{value:`resume`},`人生履历法（童年-青少年-当前+核心特质+条件特质）`,-1)]],512),[[m,Z.value]])]),u(`button`,{class:`btn btn--primary btn--lg`,style:{width:`100%`},disabled:K.value,onClick:ve},d(K.value?`生成中...`:`开始生成`),9,b)])])):o(``,!0),G.value===`expand`?(n(),s(`div`,x,[l[35]||=u(`div`,{class:`card__header`},[u(`h3`,null,`关键信息`)],-1),u(`div`,S,[u(`div`,C,[u(`div`,w,[l[24]||=u(`label`,null,[c(`姓名 `),u(`span`,{class:`badge badge--danger`},`必填`)],-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[6]||=e=>Q.name=e,placeholder:`角色姓名`},null,512),[[p,Q.name]])]),u(`div`,T,[l[26]||=u(`label`,null,`性别`,-1),t(u(`select`,{class:`select`,"onUpdate:modelValue":l[7]||=e=>Q.gender=e},[...l[25]||=[u(`option`,{value:``},`随机`,-1),u(`option`,{value:`女`},`女`,-1),u(`option`,{value:`男`},`男`,-1),u(`option`,{value:`其他`},`其他`,-1)]],512),[[m,Q.gender]])])]),u(`div`,E,[u(`div`,D,[l[27]||=u(`label`,null,`年龄`,-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[8]||=e=>Q.age=e,placeholder:`如：22岁`},null,512),[[p,Q.age]])]),u(`div`,O,[l[28]||=u(`label`,null,`身份/职业`,-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[9]||=e=>Q.role=e,placeholder:`如：宗门圣女、咖啡店店员`},null,512),[[p,Q.role]])])]),u(`div`,k,[l[29]||=u(`label`,null,`性格关键词`,-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[10]||=e=>Q.personality=e,placeholder:`如：傲娇、温柔、腹黑（可用逗号分隔多个）`},null,512),[[p,Q.personality]])]),u(`div`,A,[l[30]||=u(`label`,null,`外貌要点`,-1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[11]||=e=>Q.appearance=e,placeholder:`如：银发、红瞳、高挑`},null,512),[[p,Q.appearance]])]),u(`div`,j,[u(`label`,null,`与`+d(r.user)+`的关系`,1),t(u(`input`,{class:`input`,"onUpdate:modelValue":l[12]||=e=>Q.relationship=e,placeholder:`如：青梅竹马、师傅、对手`},null,512),[[p,Q.relationship]])]),u(`div`,M,[l[31]||=u(`label`,null,`额外说明`,-1),t(u(`textarea`,{class:`textarea`,"onUpdate:modelValue":l[13]||=e=>Q.extra=e,rows:`3`,placeholder:`任何你想补充的信息...`},null,512),[[p,Q.extra]])]),u(`div`,N,[l[32]||=u(`label`,null,`世界观/背景`,-1),t(u(`textarea`,{class:`textarea`,"onUpdate:modelValue":l[14]||=e=>Y.value=e,rows:`2`,placeholder:`NPC所在的世界背景`},null,512),[[p,Y.value]])]),u(`div`,P,[l[34]||=u(`label`,null,`描述风格`,-1),t(u(`select`,{class:`select`,"onUpdate:modelValue":l[15]||=e=>Z.value=e},[...l[33]||=[u(`option`,{value:`narrative`},`叙述体`,-1),u(`option`,{value:`yaml`},`YAML 结构化`,-1),u(`option`,{value:`detailed`},`多维度分离`,-1)]],512),[[m,Z.value]])]),u(`button`,{class:`btn btn--primary btn--lg`,style:{width:`100%`},disabled:K.value||!Q.name,onClick:ye},d(K.value?`生成中...`:`生成完整角色`),9,F)])])):o(``,!0)]),u(`div`,null,[u(`div`,I,[u(`div`,fe,[l[36]||=u(`h3`,null,`生成结果`,-1),q.value.length?(n(),s(`div`,L,[u(`button`,{class:`btn btn--primary btn--sm`,onClick:be},`注入世界书`),u(`button`,{class:`btn btn--ghost btn--sm`,onClick:l[16]||=e=>q.value=[]},`清空`)])):o(``,!0)]),u(`div`,R,[q.value.length===0&&!K.value?(n(),s(`div`,z,[...l[37]||=[u(`div`,{class:`empty-state__icon`},null,-1),u(`div`,{class:`empty-state__title`},`等待生成`,-1),u(`div`,{class:`empty-state__desc`},`在左侧设置参数后点击生成按钮`,-1)]])):o(``,!0),K.value?(n(),s(`div`,B,[...l[38]||=[u(`div`,{class:`empty-state__icon`,style:{animation:`pulse 1.5s infinite`}},null,-1),u(`div`,{class:`empty-state__title`},`AI 正在生成中...`,-1)]])):o(``,!0),(n(!0),s(a,null,i(q.value,(e,r)=>(n(),s(`div`,{key:r,class:`npc-result`},[u(`div`,V,[u(`h4`,null,d(e.name||`NPC ${r+1}`),1),u(`div`,pe,[u(`label`,me,[t(u(`input`,{type:`checkbox`,"onUpdate:modelValue":t=>e.selected=t},null,8,he),[[h,e.selected]]),l[39]||=c(` 选中注入 `,-1)])])]),u(`div`,ge,[l[40]||=u(`span`,{style:{"font-size":`11px`,color:`var(--cf-text-muted)`}},`关键词：`,-1),(n(!0),s(a,null,i(e.keys,e=>(n(),s(`span`,{key:e,class:`badge badge--accent`,style:{"margin-right":`4px`}},d(e),1))),128))]),u(`pre`,_e,d(e.content),1)]))),128))])])])])]))}},[[`__scopeId`,`data-v-92f22f96`]]);export{H as default};