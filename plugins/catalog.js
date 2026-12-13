(() => {
  const filters = document.querySelector('.filters')
  if (filters) {
    const cards = [...document.querySelectorAll('[data-platform]')]
    const [search, platform, count] = filters.children
    function update() {
      const term = search.value.trim().toLowerCase()
      let visible = 0
      for (const card of cards) {
        card.hidden = !card.textContent.toLowerCase().includes(term) ||
          Boolean(platform.value && platform.value !== card.dataset.platform)
        if (!card.hidden) visible++
      }
      count.textContent = visible ? visible + ' of ' + cards.length + ' plugins' : 'No matches. Clear search or change the filter.'
    }
    filters.hidden = false
    filters.addEventListener('input', update)
    update()
    if (location.hash === '#plugin-demo') location.replace('/plugins/multirow-product-creator/#plugin-demo')
  }
  const host = document.querySelector('[data-demo]')
  if (!host) return
  const money = n => '$' + n.toFixed(2)
  const list = s => [...new Set(s.split(',').map(v => v.trim()).filter(Boolean))]
  const demos = {
    'batch-image-branding-for-woocommerce': [
      {'Photo names (comma separated)':'Canvas Tote, Linen Shirt','Watermark':'STUDIO','Logo initials':'HG'},
      (names, mark, logo) => list(names).slice(0,20).map(name => name+' · alt text “'+name+'”').join('\n') || 'Enter a photo name.'
    ],
    'clever-coding': [
      {'Run snippet on':['Shop','Blog','All pages'],'Preview page':['Blog','Shop'],'Placement':['Head','Footer']},
      (rule,page,where) => rule===page || rule==='All pages' ? 'Snippet included in the '+where.toLowerCase()+' on '+page+'.' : page+' is outside the rule. Snippet skipped.'
    ],
    'customer-loyalty-for-woocommerce': [
      {'Purchase ($)':85,'Points per dollar':2,'Points per $1 discount':50},
      (amount,rate,unit) => unit ? Math.floor(amount*rate)+' points earned\n'+money(Math.floor(amount*rate/unit))+' in whole-dollar rewards' : 'Set a positive redemption rate.'
    ],
    'digital-accounting-for-woocommerce': [
      {'Income ($)':4200,'Expenses ($)':1850,'Expense budget ($)':2200},
      (income,cost,budget) => 'Net income  '+money(income-cost)+'\n'+money(Math.abs(budget-cost))+(cost>budget?' over budget':' remaining in budget')
    ],
    'form-harbor': [
      {'Show a follow-up for':['Design','Development'],'Visitor selects':['Design','Development'],'Follow-up label':'What is your target launch date?'},
      (rule,answer,label) => rule===answer ? 'Visible field\n'+label+'\n[ Short answer ]' : 'Follow-up field hidden for '+answer+'.'
    ],
    'importer-express': [
      {'CSV column for product name':['Item','Code'],'CSV column for SKU':['Code','Item']},
      (name,sku) => name===sku?'Choose a different column for each field.':'CSV · Item,Code\nCanvas Tote,HG-100\nTravel Mug,HG-102\n\nImport preview · Name / SKU\n'+(name==='Item'?'Canvas Tote / HG-100\nTravel Mug / HG-102':'HG-100 / Canvas Tote\nHG-102 / Travel Mug')
    ],
    'intellimail-wiz': [
      {'Sample recipient':'Morgan','Greeting':'Thanks for your order','Delivery':['WordPress mail','SMTP','API']},
      (person,greeting,route) => 'Preview via '+route+'\n\nHello '+person+',\n'+greeting+'.\n\nHarbour Goods'
    ],
    'multirow-product-editor-for-woocommerce': [
      {'Products':['Both products','Canvas Tote','Travel Mug'],'Change':['Increase','Decrease'],'Percent':10},
      (choice,action,pct) => Object.entries({'Canvas Tote':24,'Travel Mug':34}).map(([name,price])=>name+'  '+money(price)+' → '+money(choice===name||choice==='Both products'?Math.max(0,price*(1+(action==='Increase'?1:-1)*pct/100)):price)).join('\n')
    ],
    'multirow-variations-for-woocommerce': [
      {'Sizes':'S, M, L','Colours':'Sage, Ink'},
      (sizes,colours) => {const rows=list(sizes).flatMap(size=>list(colours).map(c=>size+' / '+c));return rows.length+' combinations\n'+rows.slice(0,24).join('\n')+(rows.length>24?'\n…':'')}
    ],
    'optimization-auditor': [
      {'Page title':'Our shop','Meta description':'','H1 count':2},
      (title,description,h) => [!title&&'Missing title',!description&&'Missing description',h!==1&&'Check the H1 count ('+h+')'].filter(Boolean).join('\n')||'All three sample checks pass.'
    ],
    'quote-harbor': [
      {'Hours':8,'Hourly rate ($)':95,'Discount ($)':60,'Tax (%)':5,'Deposit (%)':30},
      (hours,rate,discount,tax,deposit) => {const total=Math.max(0,hours*rate-discount)*(1+tax/100);return 'Estimate  '+money(total)+'\nDeposit  '+money(total*deposit/100)+'\nBalance  '+money(total*(1-deposit/100))}
    ],
    'schedule-harbor': [
      {'Preferred day':['Tuesday','Wednesday','Friday'],'Site time':['09:00','11:30','15:00'],'Consultation fee ($)':65},
      (day,time,fee) => day+' at '+time+' · site time\n'+(fee?money(fee)+' consultation':'Free consultation')+'\nRequest pending review'
    ],
    'seo-gladiator': [
      {'Search title':'Handmade canvas bags','Meta description':'Explore locally made totes and shoulder bags.'},
      (title,description) => 'example.com / bags\n'+title+'\n'+description+'\n\n'+title.length+' title characters · '+description.length+' description characters'
    ],
    'shipping-wiz-for-woocommerce': [
      {'Domestic cart ($)':65,'Flat rate ($)':12,'Free shipping from ($)':85},
      (cart,rate,min) => 'Shipping  '+money(cart>=min?0:rate)+'\n'+(cart>=min?'Free shipping available':money(min-cart)+' to free shipping')
    ],
    'site-amphetamine': [
      {'Visitor':['Anonymous','Logged in'],'Page':['Public page','Excluded page'],'Page caching':['Enabled','Disabled']},
      (visitor,page,cache) => cache==='Disabled'?'Cache off':visitor==='Logged in'?'Bypass for signed-in visitor':page==='Excluded page'?'Bypass for excluded page':'Eligible for page caching on anonymous visits'
    ],
    'traffic-gladiator': [
      {'Report':['All pages','Shop','Blog'],'Period':['Two days','Today','Yesterday']},
      (page,period) => {const rows={Shop:[38,52],Blog:[22,31]};return Object.entries(rows).filter(([key])=>page==='All pages'||page===key).map(([key,[a,b]])=>key+' · '+(period==='Today'?b:period==='Yesterday'?a:a+b)+' page views').join('\n')}
    ]
  }
  const [fields, preview] = demos[host.dataset.demo]
  const form = document.createElement('form')
  const inputs = Object.entries(fields).map(([title,value])=>{
    const label = document.createElement('label')
    label.textContent = title
    const field = document.createElement(Array.isArray(value)?'select':'input')
    if (Array.isArray(value)) value.forEach(v=>field.add(new Option(v,v)))
    else {
      field.defaultValue = value
      field.maxLength = 120
      if (typeof value==='number') {
        field.type='number'
        field.min=0
        field.max=title.includes('%')||title==='Percent'?100:1000000
        field.step=/count|Points|Hours/.test(title)?1:0.01
        field.required=true
      }
    }
    label.append(field)
    form.append(label)
    return field
  })
  const reset = document.createElement('button')
  reset.type='reset'
  reset.className='rcp-button rcp-secondary'
  reset.textContent='Reset example'
  form.append(reset)
  const result=document.createElement('div')
  result.setAttribute('role','status')
  function render() {
    const values=inputs.map(input=>input.type==='number'?input.valueAsNumber:input.value.trim())
    result.textContent=inputs.every(input=>input.validity.valid)?preview(...values):'Check the highlighted value and enter a number within range.'
    if(host.dataset.demo.startsWith('batch-') && list(values[0]).length){
      const tile=document.createElement('div')
      tile.className='sample'
      tile.textContent=values[1]
      const logo=document.createElement('b')
      logo.textContent=values[2]
      tile.append(logo)
      result.prepend(tile)
    }
  }
  host.append(form,result)
  form.oninput=render
  form.onreset=()=>requestAnimationFrame(render)
  form.onsubmit=event=>event.preventDefault()
  render()
})()
