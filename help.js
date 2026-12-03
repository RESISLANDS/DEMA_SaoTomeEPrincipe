// Help texts shown in the Help window. Each key can be opened from a "?" button with data-help="key".
const HELP = {
  start: ['Getting started', `
<p>Your group works through three steps:</p>
<ol><li><b>Rate indicators.</b> 31 indicators in three dimensions: A Actors &amp; roles, B Data value chain, C Governance. Each person rates on their own (the Initial rating). The group result is worked out automatically. The final value is agreed in plenary.</li>
<li><b>See profile.</b> Charts of your ratings.</li>
<li><b>Plan actions.</b> Concrete actions for the weakest indicators.</li></ol>
<p>Use the numbered tabs at the top to move between steps. You can go back and change any answer at any time.</p>
<p>Each indicator shows its name, a <b>Description</b> you can open, and the five phases with a slider for your rating.</p>
<p>The facilitator may ask your group to rate only one dimension. Use the A, B, C buttons above the indicator list to show only that dimension.</p>`],
  group: ['Groups and the group result', `
<p>Everyone in a group chooses the <b>same group</b> from the list, and types <b>their own name or initials</b>. Each person gives their own rating. Discuss as much as you like, but the slider is yours.</p>
<p>The <b>group result</b> is worked out automatically for each indicator:</p>
<ul><li>It is the <b>most frequent phase</b> among the members. Example: 3, 3, 2 gives <b>3</b>.</li>
<li>If there is a <b>tie</b>, the <b>lowest</b> of the tied phases is taken. Example: two people with 4 and 2 give <b>2</b>. Four people with 2, 2, 4, 4 give <b>2</b>.</li>
<li>"Prefer not to rate" and indicators someone has not rated are not counted as votes.</li></ul>
<p>The box <b>Your group so far</b> under each indicator shows everyone's phase and the current group result. Hover over a name to read that person's evidence. New answers from others appear within about 30 seconds.</p>
<p>For the <b>overall result</b> across all groups, the same rule is applied to the group results: the most frequent group result, and the lowest one if there is a tie.</p>
<p>Your individual answers are always kept. The results are calculated from them, and the facilitator receives both. After the plenary discussion, the facilitator enters the agreed value (the <b>Consulted rating</b>).</p>
<p class="muted">Your name is stored with your answers in the results sheet. Initials are enough.</p>`],
  round: ['Initial and Consulted rating', `
<p>The DEMA workbook has two ratings per indicator. In this workshop they are filled in like this:</p>
<ul><li><b>Initial rating</b>: <b>your own</b> rating, given in this page. Each group's result and the overall result across groups are worked out from everyone's Initial ratings.</li>
<li><b>Consulted rating</b>: the value the <b>plenary agrees on</b> after discussing the Initial results of all groups. The facilitator enters it. It is the DEMA rating "validated with stakeholders".</li></ul>
<p>Both are kept: your Initial rating is never overwritten. Once a Consulted value has been agreed, it appears in the box under the indicator as <b>Agreed in plenary</b>.</p>
<p>Action planning follows the <b>Consulted</b> (agreed) rating, as in the workbook, and is the same for every group. Indicators without an agreed value show no suggested action yet.</p>`],
  rating: ['How to rate', `
<ol><li>Read the indicator. Open <b>Description</b> if you need the DEMA definition.</li>
<li>Read the five phases from 1 to 5. Each describes how the ecosystem works at that level.</li>
<li>Choose the <b>highest phase that is fully true for São Tomé e Príncipe today</b>, not what is planned. If only part of a phase is true, choose the phase below.</li>
<li>Move the slider, or click a phase.</li>
<li>Write your evidence.</li></ol>
<p>Not sure? Choose the lower phase and explain in the evidence box. If you cannot judge the indicator at all, tick <b>I prefer not to rate</b>. Your choice then does not count as a vote.</p>`],
  phases: ['The five phases', `
<p>The DEMA Maturity Matrix uses five phases. The short summaries below are only a guide; the description shown for each indicator is what counts.</p>
<table class="ptab"><tr><td><b>1 Incomplete, ad hoc</b></td><td>Things happen by chance or by individual effort. Nothing is organised.</td></tr>
<tr><td><b>2 Recognized but reactive</b></td><td>The need is recognised. Action happens mainly after a disaster or when someone asks.</td></tr>
<tr><td><b>3 Managed and defined</b></td><td>There are agreed procedures and roles, written down and used for the main datasets.</td></tr>
<tr><td><b>4 Controlled, optimizing</b></td><td>Procedures are followed across the ecosystem, monitored and improved.</td></tr>
<tr><td><b>5 State of the art, transformational</b></td><td>The way of working is embedded, innovative and an example for others.</td></tr></table>
<p>Besides a phase you can choose <b>Prefer not to rate</b> (for example when you lack evidence). An indicator you have not touched stays <b>Not yet rated</b>. These are the same options as in the workbook's Maturity Rating Form.</p>`],
  evidence: ['What counts as evidence', `
<p>Evidence is something you can point to: a law, plan, agreement, dataset, portal, report, a recent event that showed how things work, or your own experience as a data producer or user.</p>
<p>Good evidence answers: <b>what</b> exists, <b>who</b> holds it, and <b>how</b> you know it works in practice.</p>
<p>Example: <i>"The data-sharing agreement between agency X and agency Y exists on paper, but during the last flood the data came by personal e-mail."</i></p>
<p>Write disagreements too. They are useful in the plenary.</p>`],
  profile: ['Reading the profile', `
<p><b>Tiles</b>: one per dimension. The coloured strip shows how many indicators sit at each phase, from light (phase 1) to dark (phase 5), plus the weakest indicator.</p>
<p><b>Radar</b>: the average phase of each of the eight subdimensions. The <b>blue</b> area is your group's result and the <b>orange dashed</b> line is your own rating. Points near the centre are weak, points near the edge are strong.</p>
<p><b>Every indicator</b>: one row per indicator, columns are phases 1 to 5. The <b>blue dot</b> is the group result and the <b>orange ring</b> is your rating. A ring around a dot means you agree with the group. Hover over a row for details.</p>
<p>Averages are only for discussion. In the DEMA method the phase of each indicator is what counts.</p>`],
  actions: ['Writing good actions', `
<p>This page works like the workbook's <b>Action Customization Form</b>:</p>
<ol><li>Choose the <b>indicator</b>. The 31 rating indicators become 26 action items, because the six data-quality indicators (B.1.3 a-f) share one action item.</li>
<li>Read the <b>suggested action(s)</b>. They come from the workbook's Action Matrix and depend on the current phase: the Consulted rating agreed in plenary, the same for every group. Indicators not agreed yet show no suggestion. If the phase is 2, you see the actions for moving from phase 2 to phase 3. For B.1.3 a-f the lowest of the six data-quality results counts. At phase 5 the advice is to sustain and explore further.</li>
<li>Write <b>one context-specific action per card</b> for São Tomé e Príncipe. Replace "coordinating entity" with the real national body. A good action is concrete: who does what, by when, with which resources.</li>
<li>Fill in priority, lead partner, contributors, resource requirement, timeframe and status. The timeframe places the action in the Action Plan: Short Q1–Q2, Medium Q3–Q6, Long Q7–Q8.</li></ol>
<p><i>Weak:</i> "Improve data sharing."<br><i>Better:</i> "The national disaster management agency and agency Y sign a data-sharing agreement for flood observations within 6 months, funded by project Z."</p>
<p>The buttons with indicator codes show your group's lowest results. Actions written by other members of your group are listed at the bottom.</p>`],
  saving: ['Saving, internet and backups', `
<p><b>Saving is automatic.</b> Every letter you type and every slider move is stored on this laptop at once. Closing the page, refreshing or losing the internet does not lose your work. Open the page again and you continue where you stopped.</p>
<p><b>Sending is automatic too.</b> The bar under the header shows the state:</p>
<ul><li><span class="sdot ok"></span> <b>All saved</b>: everything is on this laptop and with the facilitator.</li>
<li><span class="sdot wait"></span> <b>Waiting to send</b>: saved on this laptop. The page keeps trying to send every few seconds. You can keep working.</li>
<li><span class="sdot bad"></span> <b>Offline</b>: no internet. Your answers are safe on this laptop and will be sent when the connection returns.</li></ul>
<p>If the page warns you when you leave, some answers have not been sent yet. Stay a moment, or go ahead: they are still on this laptop and will be sent the next time the page is opened on it.</p>
<p><b>Extra safety:</b> <b>Backup file</b> downloads all your answers. <b>Load backup</b> on any laptop restores them. <b>Download my answers (Excel)</b> gives a file you can hand to the facilitator on a USB stick.</p>
<p class="muted">Use the same browser on the same laptop. A private window or another browser does not see the saved answers.</p>`],
  facilitator: ['Facilitator view', `
<p><b>The flow.</b> 1. Groups give their Initial ratings. 2. You discuss the results in plenary. 3. You enter the <b>Agreed</b> value per indicator. That value is the DEMA <b>Consulted</b> rating.</p>
<p><b>Group columns</b>: each group's Initial result, the most frequent phase among its members (the lowest if there is a tie). <b>Initial overall</b>: the same rule applied to the group results. Hover over a cell to see every vote and the evidence.</p>
<p><b>Spread</b> is the difference between the highest and the lowest group. A spread of 2 or more is shown in orange: start the discussion there.</p>
<p><b>Agreed (Consulted)</b>: choose the phase the plenary agrees on and write why in <b>Justification</b>. Values are saved on this laptop at once and sent to the sheet automatically; a dashed outline means not sent yet. <b>Copy overall into empty Agreed cells</b> fills the Initial overall result into every empty Agreed cell, for indicators the plenary accepts without change.</p>
<p>The group buttons show how many people answered and when the last answer arrived. Green is under 15 minutes, amber under 60 minutes, red is older.</p>
<p><b>Download all (Excel)</b> gives the tabs Agreed (Consulted), Overall, Group results, Raw responses (every individual answer, unchanged) and Actions.</p>`],
};
