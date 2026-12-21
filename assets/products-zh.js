/* Simplified Chinese overlay for the 14 catalogue products. Loaded only on /zh/ pages, after products.js.
   English product objects stay untouched; this file copies each product and replaces the readable fields. */
(function(){
  if(!window.BOCCINI||!/^\/zh(\/|$)/.test(location.pathname)) return;
  const ZH={
    pdrn:{
      seoTitle:'Lumina PDRN 安瓶精华，10,000 ppm，可搭配微针 | Boccini',
      seoDesc:'PDRN 10,000 ppm 安瓶精华，含益生菌发酵溶胞物与 7 种肽。可搭配 MTS 微针，或用于焕肤与激光后的恢复护理。新加坡诊所供应。',
      benefits:[['helix','再生修护'],['mesh','胶原支持'],['pulse','术后恢复']],
      series:'Lumina', line:'Lumina Skin Booster', name:'PDRN', title:'Lumina Skin Booster — PDRN',
      short:'针对受损与熟龄肌的修护精华。PDRN 与益生菌溶胞物，帮助焕肤与激光后重建肌肤韧性。',
      long:'一支针对细胞更新与结构支撑的修护精华。配方含 PDRN 与益生菌发酵溶胞物，协助肌肤恢复、支持胶原活性，并提升整体耐受与韧性。',
      suited:['受损肌','熟龄肌'],
      ingredients:['PDRN（10,000 ppm）','乳酸菌与双歧杆菌发酵溶胞物','7 种肽'],
      feel:'更平滑、更平衡，看起来也更焕新',
      apply:'爽肤后均匀涂抹。可搭配 MTS 护理，或作为进阶项目前的准备步骤。尤其适合焕肤或激光后的恢复护理。若要加深修护与吸收，可随后敷上面膜。',
      spec1:'受损 · 熟龄', spec2:'PDRN 10,000 ppm'
    },
    am:{
      seoTitle:'敏感肌 PHA 焕肤：Dewy Peel AM Pro | Boccini',
      seoDesc:'以葡糖酸内酯（PHA）与乳糖酸配制的温和焕肤，适合敏感、干燥与屏障受损肌。细化肤质而不刺激。专业护理使用。',
      tag:'无恢复期焕肤',
      benefits:[['leaf','舒缓'],['shield','屏障'],['drop','保湿']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'AM Pro', title:'Dewy Peel Series (D1) — AM Pro',
      short:'适合敏感与干燥肌的温和 PHA 焕肤。细化肤质而不刺激，让屏障保持安定。',
      long:'以葡糖酸内酯（PHA）配制的温和焕肤方案，在细化肤质的同时保全肌肤完整。专为受损或敏感肌设计，循序去角质而不刺激，巩固屏障并恢复水油平衡。',
      suited:['敏感肌','干燥肌','屏障受损肌'],
      ingredients:['葡糖酸内酯（PHA）','乳糖酸'],
      feel:'安定、水润，肤质细致却不紧绷',
      apply:'清洁后均匀涂抹。可作为敏感肌的第一步焕肤，或较强护理前的准备阶段。也可在疗程之间维持肌肤稳定。',
      spec1:'敏感 · 干燥', spec2:'葡糖酸内酯 PHA'
    },
    sb:{
      seoTitle:'油性肌水杨酸焕肤：Dewy Peel SB Pro | Boccini',
      seoDesc:'水杨酸（BHA）与甘醇酸（AHA）焕肤，适合油性、易痘与毛孔堵塞肌。疏通毛孔并调节油脂。用于诊所痘肌护理流程。',
      tag:'无恢复期焕肤',
      benefits:[['pores','净澈毛孔'],['oil','控油'],['layers','细致肤质']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'SB Pro', title:'Dewy Peel Series (D1) — SB Pro',
      short:'水杨酸与甘醇酸疏通堵塞毛孔、调节油脂，让肌肤看起来更清爽干净。',
      long:'结合水杨酸（BHA）与甘醇酸（AHA）的定向去角质配方，深入清洁毛孔并调节多余皮脂。针对堵塞、反复长痘与肤质不平，同时提升整体清透感。',
      suited:['油性肌','易痘肌','毛孔堵塞'],
      ingredients:['水杨酸（BHA）','甘醇酸（AHA）'],
      feel:'更洁净、更平滑，油脂感下降，肤色也更清透',
      apply:'清洁后均匀涂抹。适合痘肌护理或油性肌流程。',
      spec1:'油性 · 易痘', spec2:'水杨酸 + 甘醇酸'
    },
    el:{
      seoTitle:'细纹乳酸焕肤：Dewy Peel EL Pro | Boccini',
      seoDesc:'乳酸与甘醇酸焕肤，适合熟龄与缺水肌。柔化细纹并维持水润。中等强度的专业焕肤方案。',
      tag:'无恢复期焕肤',
      benefits:[['waves','柔滑'],['drop','保湿'],['sparkle','光泽']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'EL Pro', title:'Dewy Peel Series (D1) — EL Pro',
      short:'乳酸焕肤，在更新肌肤、柔化细纹的同时，让肌肤保持饱满水润。',
      long:'以乳酸为主的焕肤方案，温和去角质并同步补水。用于改善弹性、柔化细纹、提升光泽，同时不牺牲水分。',
      suited:['熟龄肌','细纹','缺水肌'],
      ingredients:['乳酸（AHA）','甘醇酸（AHA）'],
      feel:'饱满、柔韧，肤质更平滑，看起来也更焕新',
      apply:'清洁后均匀涂抹。适合抗老护理，或作为兼顾保湿的中强度焕肤。',
      spec1:'熟龄 · 缺水', spec2:'乳酸 + 甘醇酸'
    },
    or:{
      seoTitle:'色沉杏仁酸焕肤：Dewy Peel OR Pro | Boccini',
      seoDesc:'杏仁酸（扁桃酸）与传明酸化学焕肤，针对色沉、肤色不均与暗沉。无恢复期，经多次护理逐步提亮。用于亮肤流程。',
      tag:'无恢复期焕肤',
      benefits:[['sun','均匀肤色'],['sparkle','提亮'],['leaf','舒适']],
      series:'Dewy Peel', line:'Dewy Peel Series', name:'OR Pro', title:'Dewy Peel Series — OR Pro',
      short:'杏仁酸与传明酸温和均匀肤色、减轻暗沉，经多次护理逐步见效。',
      long:'结合杏仁酸（扁桃酸）与传明酸的双重配方，针对色沉、肤色不均与暗沉。在维持舒适与清透的同时，支持逐步提亮。',
      suited:['色素沉着','肤色不均','暗沉肌'],
      ingredients:['杏仁酸（AHA）','传明酸'],
      feel:'更亮、更均匀，肤质也更细致',
      apply:'清洁后均匀涂抹。适合色沉护理或亮肤流程。可在多次护理中逐步校正肤色。',
      spec1:'色沉 · 暗沉', spec2:'杏仁酸 + 传明酸'
    },
    spirulina:{
      seoTitle:'螺旋藻面膜粉：护理室专用 | Boccini',
      seoDesc:'含螺旋藻、积雪草、洋甘菊与水解胶原的粉状面膜。焕肤或肌底精华后补水，舒缓受热肌肤。诊所专业使用。',
      benefits:[['leaf','舒缓'],['drop','保湿'],['pulse','恢复']],
      series:'Mask', line:'Treatment Mask', name:'Spirulina Powder Mask', title:'Spirulina Powder Mask',
      short:'深层补水，舒缓护理后发热的肌肤，恢复舒适。',
      long:'深层补水，同时舒缓热应激肌肤，恢复舒适。支持肌肤恢复，巩固自然再生，让肤况更平衡、更安定。',
      suited:['护理后肌肤','热应激肌','缺水肌'],
      ingredients:['螺旋藻粉','积雪草提取物','洋甘菊提取物','水解胶原','蓍草花提取物'],
      feel:'安定、细致，看起来也更修复',
      apply:'将粉末调匀后敷于焕肤或肌底精华之后，帮助降温、舒缓并支持恢复。',
      spec1:'护理后 · 热应激', spec2:'螺旋藻 + 积雪草'
    },
    hyocean:{
      seoTitle:'诊所胶原面膜：Hyocean Aquaring Mask | Boccini',
      seoDesc:'水解胶原面膜，提供持续保湿与屏障支持。用于焕肤或肌底精华之后的缺水或干燥肌。专业护理使用。',
      benefits:[['drop','保湿'],['shield','屏障'],['waves','柔滑']],
      series:'Mask', line:'Treatment Mask', name:'Hyocean Aquaring Mask', title:'Hyocean Aquaring Mask',
      short:'持续补水，帮助肌肤锁住水分，触感更平滑、更柔韧。',
      long:'持续补水，并提升肌肤锁水能力，帮助恢复平衡与舒适。支持屏障功能，改善整体肤质，让肤况更平滑、更柔韧，也更清新。',
      suited:['缺水肌','干燥肌','屏障支持'],
      ingredients:['水解胶原'],
      feel:'更平滑、更柔韧，水润却不黏腻',
      apply:'于焕肤或肌底精华之后敷用，帮助补水并支持屏障。',
      spec1:'缺水 · 干燥', spec2:'水解胶原'
    },
    hydrating:{
      seoTitle:'保湿肌底精华：Lumina Ultra Hydrating | Boccini',
      seoDesc:'含 β-葡聚糖、5 种积雪草提取物、透明质酸钠与泛醇的屏障保湿精华。适合干燥、敏感肌；建议在 MTS 或焕肤前一周开始使用。',
      benefits:[['drop','深层保湿'],['shield','屏障防护'],['waves','弹性']],
      series:'Lumina', line:'Lumina Skin Booster', name:'Ultra Hydrating', title:'Lumina Skin Booster — Ultra Hydrating',
      short:'屏障保湿精华，补充水分、舒缓敏感，并为后续项目做好准备。',
      long:'强化屏障的保湿精华，补充水分并巩固肌肤自身防护。配方含 β-葡聚糖与积雪草复合成分，舒缓敏感、改善弹性，让肤况健康、得到滋养。',
      suited:['干燥肌','敏感肌'],
      ingredients:['β-葡聚糖','5 种积雪草提取物','透明质酸钠','泛醇'],
      feel:'饱满、舒适，深层水润',
      apply:'爽肤后均匀涂抹。可搭配 MTS 护理。持续使用有助于逐步建立肌肤韧性；建议在 MTS、焕肤或激光前一周开始使用，为肌肤做准备。',
      spec1:'干燥 · 敏感', spec2:'β-葡聚糖 + 积雪草'
    },
    radiance:{
      seoTitle:'淡化色沉亮肤精华：Lumina Radiance | Boccini',
      seoDesc:'含石榴籽、烟酰胺、火龙果与枇杷叶的抗氧化亮肤精华。针对暗沉与色沉。30 ml，专业护理与零售皆可。',
      benefits:[['shield','抗氧化'],['sun','均匀肤色'],['sparkle','清透']],
      series:'Lumina', line:'Lumina Skin Booster', name:'Radiance Brightening', title:'Lumina Skin Booster — Radiance Brightening',
      short:'抗氧化亮肤精华，针对暗沉与色沉，帮助恢复清透。',
      long:'富含抗氧化物的亮肤精华，针对暗沉与色沉。配方含石榴籽提取物与烟酰胺，帮助对抗氧化损伤、预防色素沉着并恢复清透，让肌肤更亮、更有光泽。',
      suited:['暗沉肌','色素沉着'],
      ingredients:['石榴籽提取物','烟酰胺','火龙果提取物','枇杷叶提取物'],
      feel:'更亮、更清透，也更有光泽',
      apply:'爽肤后均匀涂抹。可搭配 MTS 护理，也适合与亮肤焕肤流程一起使用。',
      spec1:'暗沉 · 色沉', spec2:'石榴 + 烟酰胺'
    },
    hydromask:{
      seoTitle:'激光后修护面膜：Bifida Peptide Hydro Mask | Boccini',
      seoDesc:'椰果纤维修护面膜，含 β-葡聚糖、5 种藻类提取物与乳酸菌发酵物。用于 MTS、水光、激光或焕肤后的补水与舒缓。',
      benefits:[['drop','密集保湿'],['leaf','舒缓'],['pulse','恢复']],
      series:'Mask', line:'Treatment Mask', name:'Bifida Peptide Hydro Mask', title:'Bifida Peptide Hydro Mask',
      short:'椰果纤维修护面膜，用于项目后的快速修护。',
      long:'功能性椰果纤维面膜，用于快速修护。β-葡聚糖、藻类提取物与乳酸菌发酵溶胞物带来密集保湿，舒缓肌肤并强化屏障，让肤况安定、得到补充，也更深一层恢复。',
      suited:['敏感肌','干燥肌','热应激肌'],
      ingredients:['β-葡聚糖','5 种藻类提取物','乳酸菌发酵溶胞物','积雪草提取物','泛醇'],
      feel:'安定、得到补充，深层恢复',
      apply:'于 MTS、水光、激光或化学焕肤后敷 10 至 20 分钟，或用于受热、干燥影响的肌肤。也有助于先前精华的吸收。',
      spec1:'项目后 · 干燥', spec2:'β-葡聚糖 + 藻类'
    },
    cleanser:{
      seoTitle:'专业洁面泡沫 1000 ml：Active Soothing Cleanser | Boccini',
      seoDesc:'含茵陈蒿、金缕梅、苦参与茶树的温和泡沫洁面。清洁而不破坏屏障，调节油脂并舒缓。1000 ml，适合各种肤质。',
      benefits:[['layers','深层清洁'],['oil','控油'],['leaf','舒缓']],
      series:'Treatment Essentials', line:'Treatment Essentials', name:'Active Soothing Cleanser', title:'Active Soothing Cleanser',
      short:'轻柔如云的泡沫，彻底清洁而不扰动屏障，同时控油、舒缓。',
      long:'轻柔绵密的泡沫洁面，彻底清洁而不破坏肌肤屏障。配方含茵陈蒿、金缕梅与茶树提取物，带来必要的抑菌与舒缓支持，同时调节油脂、安定肌肤。',
      suited:['各种肤质','油性肌','干燥肌'],
      ingredients:['茵陈蒿提取物','金缕梅叶提取物','苦参根提取物','茶树提取物'],
      feel:'干净、清爽、舒适，绝不紧绷',
      apply:'作为专业护理的第一步清洁，适合各种肤质，也可纳入居家流程。油性与干燥肌都适用。',
      spec1:'各种肤质', spec2:'茵陈蒿 + 茶树'
    },
    marine:{
      seoTitle:'敏感肌海洋爽肤水 1000 ml：Marine Soft Skin | Boccini',
      seoDesc:'含海水、神经酰胺 NP、泛醇与藻类的矿物海洋爽肤水。平衡 pH 并补水；也可作为敏感或日晒后肌肤的湿敷。',
      benefits:[['layers','pH 平衡'],['drop','保湿'],['waves','矿物质']],
      series:'Treatment Essentials', line:'Treatment Essentials', name:'Marine Soft Skin', title:'Marine Soft Skin',
      short:'矿物海洋爽肤水，平衡 pH、补水，并舒缓敏感肌。',
      long:'富含矿物质的海洋爽肤水，补水并恢复肌肤自然 pH。配方含海水、神经酰胺 NP 与海洋藻类提取物，补充矿物质与微量元素，支持健康、有韧性的肤况。',
      suited:['各种肤质','敏感肌'],
      ingredients:['海水','神经酰胺 NP','泛醇','海洋藻类提取物'],
      feel:'平衡、清新，柔和补水',
      apply:'每日清洁后使用，帮助平衡肌肤 pH。敏感、日晒后或受损肌，或换季时，可用纱布或化妆棉湿敷。也可作为保湿喷雾，或与软膜粉调和。',
      spec1:'各种肤质', spec2:'海水 + 神经酰胺 NP'
    },
    azulene:{
      seoTitle:'薁舒缓凝胶（含依克多因）1000 ml：Dewy Glow | Boccini',
      seoDesc:'含愈创薁、依克多因、6 种积雪草提取物与洋甘菊的清凉凝胶。舒缓敏感与热应激肌；激光或日晒后可作清凉面膜。1000 ml。',
      benefits:[['drop','快速降温'],['leaf','舒缓'],['shield','屏障支持']],
      series:'Treatment Essentials', line:'Treatment Essentials', name:'Dewy Glow Azulene Gel', title:'Dewy Glow Azulene Gel',
      short:'清凉、起效快的凝胶，舒缓激光或日晒后的敏感肌。',
      long:'清凉、起效快的舒缓凝胶，安定敏感肌并巩固屏障。配方含愈创薁、依克多因与积雪草复合成分，迅速舒缓敏感，同时支持肌肤再生，让肤况清凉、安定、舒适。',
      suited:['敏感肌','热应激肌','易痘肌'],
      ingredients:['愈创薁','依克多因','6 种积雪草提取物','洋甘菊花提取物'],
      feel:'清凉、安定、舒适',
      apply:'清洁与爽肤后均匀涂抹。适合作为激光或日晒后的清凉保湿面膜。也可作过夜免洗面膜，或护理过程中的超声凝胶。',
      spec1:'敏感 · 热应激', spec2:'愈创薁 + 依克多因'
    },
    neugel:{
      seoTitle:'化学焕肤中和凝胶：Dewy Neu Gel | Boccini',
      seoDesc:'Dewy Peel Series D1 的 pH 平衡中和凝胶。焕肤后舒缓安定：5 ml，按摩 3 分钟后擦去。180 ml，专业护理使用。',
      tag:'无恢复期焕肤',
      benefits:[['layers','pH 平衡'],['leaf','舒缓'],['drop','轻盈保湿']],
      series:'Dewy Peel', line:'Dewy Peel Series (D1)', name:'Dewy Neu Gel', title:'Dewy Neu Gel',
      short:'平衡 pH 的中和凝胶，收尾每一次 Dewy Peel，让肌肤保持安定舒适。',
      long:'清爽轻盈的 pH 平衡中和凝胶，用于 Dewy Peel Series (D1) 叠涂之后。帮助肌肤回到平衡，舒缓安定，并留下一层薄薄水分，护理可随即进入 Lumina PDRN 导入。',
      suited:['所有 Dewy Peel 护理','各种肤质'],
      ingredients:['洋甘菊花水','积雪草提取物','β-葡聚糖','绿茶提取物'],
      feel:'安定、平衡、舒适',
      apply:'Dewy Peel 叠涂后，取 5 ml（按压 2 下），以轻柔画圈按摩 3 分钟，然后擦去。随后使用 Lumina Skin Booster PDRN。',
      spec1:'每次 Dewy Peel 之后', spec2:'洋甘菊 + 积雪草'
    }
  };
  BOCCINI.products=BOCCINI.products.map(p=>{
    const z=ZH[p.id]; if(!z) return p;
    return Object.assign({}, p, z);
  });
})();
