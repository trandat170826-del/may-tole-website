const products = [
  {id:1,name:"Đồ bộ Shin Cầu Vòng",category:"shin",categoryName:"Shin",price:91000,oldPrice:129000,tag:"ƯA CHUỘNG",image:"images/Shin Cầu Vòng.jpg",description:"Thiết kế họa tiết cầu vòng, hoạt họa đa dạng nhiều màu sắc và anh em shin, phù hợp mặc ở nhà hoặc những buổi dạo chơi nhẹ nhàng.",colors:["Vàng kem","Xanh lam"],sizes:["XL"]},
  {id:2,name:"Đồ bộ Shin Hóa Trang",category:"shin",categoryName:"Shin",price:91000,oldPrice:116000,tag:"ĐA DẠNG",image:"images/Shin Hóa Trang.jpg",description:"Thiết kế họa tiết shin hóa trang dễ thương, hình trái tim và nhiều ngôi sao, phối màu nổi bật dành cho cô nàng yêu sự trẻ trung.",colors:["Xanh lục","Hồng"],sizes:["XL"]},
  {id:3,name:"Đồ bộ Gấu Dâu Hồng",category:"gau",categoryName:"Gấu",price:91000,oldPrice:0,tag:"DỄ THƯƠNG",image:"images/Gấu Dâu Hồng.jpg",description:"Thiết kế họa tiết nhiều bé gấu dâu, trái tim và quả dâu, tạo cảm giác dễ thương phù hợp để mặc đi ngủ.",colors:["Hồng kem","Hồng"],sizes:["XL"]},
  {id:4,name:"Đồ bộ Gấu Tiểu Thư",category:"gau",categoryName:"Gấu",price:91000,oldPrice:0,tag:"YÊU THÍCH",image:"images/Gấu Tiểu Thư.jpg",description:"Thiết kế họa tiết quý phái, gấu mặc đồ phong cách tiểu thư, phù hợp cho nhu cầu mặc tại nhà yêu thích sự thanh lịch.",colors:["Trắng","Tím kem"],sizes:["XL"]},
  {id:5,name:"Đồ bộ Thú Con Hồng",category:"thu",categoryName:"Thú",price:91000,oldPrice:129000,tag:"MẪU MỚI",image:"images/Thú Con Hồng.jpg",description:"Thiết kế họa tiết thú con vui nhộn mang đến vẻ ngoài tươi tắn và nữ tính.",colors:["Vàng","Hồng phấn"],sizes:["XL"]},
  {id:6,name:"Đồ bộ Cún Bông Trắng",category:"cun",categoryName:"Cún",price:91000,oldPrice:129000,tag:"BÁN CHẠY",image:"images/Cún Bông Trắng.jpg",description:"Thiết kế họa tiết cún bông trắng, sọc đan xen tạo cảm giác mát mẻ có thể mặc khi đi chơi.",colors:["Xanh nhạt","Trắng"],sizes:["XL"]},
  {id:7,name:"Đồ bộ Melody Sọc Xanh",category:"melody",categoryName:"Melody",price:91000,oldPrice:0,tag:"NHẸ NHÀNG",image:"images/Melody Sọc Xanh.jpg",description:"Thiết kế họa tiết nhiều tông màu khác biệt dành cho các bạn nữ yêu thích nhân vật melody mang phong cách mới lạ.",colors:["Cam","Xanh lục"],sizes:["XL"]},
  {id:8,name:"Đồ bộ Bi Trắng Đen",category:"bi",categoryName:"Bi",price:91000,oldPrice:116000,tag:"TỐI GIẢN",image:"images/Bi Trắng Đen.jpg",description:"Thiết kế họa tiết chấm bi tối giản, dễ lựa chọn và phù hợp nhiều lứa tuổi.",colors:["Trắng","Đen"],sizes:["XL"]}
];

const $ = (selector) => document.querySelector(selector);
const money = value => new Intl.NumberFormat("vi-VN").format(value) + "₫";
let cart = JSON.parse(localStorage.getItem("mayToleCart") || "[]");
let activeProduct = null;
let toastTimer;

function saveCart(){ localStorage.setItem("mayToleCart", JSON.stringify(cart)); }
function showToast(message){
  const toast=$("#toast"); toast.textContent=message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>toast.classList.remove("show"),2300);
}
function renderProducts(){
  const keyword=$("#searchInput").value.trim().toLowerCase();
  const category=$("#categoryFilter").value;
  const sort=$("#sortSelect").value;
  let list=products.filter(p=>(category==="all"||p.category===category) && (p.name.toLowerCase().includes(keyword)||p.categoryName.toLowerCase().includes(keyword)));
  if(sort==="price-asc") list.sort((a,b)=>a.price-b.price);
  if(sort==="price-desc") list.sort((a,b)=>b.price-a.price);
  if(sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name,"vi"));
  $("#productCount").textContent=`${list.length} sản phẩm`;
  $("#emptyState").classList.toggle("hidden",list.length!==0);
  $("#productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-image" data-detail="${p.id}">
        <img src="${p.image}" alt="${p.name}" loading="lazy">
        <span class="product-tag">${p.tag}</span>
        <button class="quick-view" data-detail="${p.id}">Xem chi tiết</button>
      </div>
      <div class="product-info">
        <span class="product-category">${p.categoryName}</span>
        <h3>${p.name}</h3>
        <div class="product-bottom"><div><span class="price">${money(p.price)}</span>${p.oldPrice?`<span class="old-price">${money(p.oldPrice)}</span>`:""}</div><button class="add-btn" data-add="${p.id}" aria-label="Thêm ${p.name} vào giỏ">+</button></div>
      </div>
    </article>`).join("");
}
function addToCart(productId, color, size){
  const p=products.find(item=>item.id===Number(productId)); if(!p)return;
  const selectedColor=color||p.colors[0], selectedSize=size||p.sizes[0];
  const key=`${p.id}-${selectedColor}-${selectedSize}`;
  const existing=cart.find(item=>item.key===key);
  if(existing) existing.qty++; else cart.push({key,id:p.id,color:selectedColor,size:selectedSize,qty:1});
  saveCart(); renderCart(); showToast("Đã thêm sản phẩm vào giỏ hàng ♡");
}
function cartDetails(){
  return cart.map(item=>({...item,product:products.find(p=>p.id===item.id)})).filter(item=>item.product);
}
function renderCart(){
  const items=cartDetails(), count=items.reduce((sum,item)=>sum+item.qty,0);
  const total=items.reduce((sum,item)=>sum+item.product.price*item.qty,0);
  $("#cartCount").textContent=count; $("#drawerCount").textContent=`(${count})`; $("#cartSubtotal").textContent=money(total); $("#checkoutTotal").textContent=money(total);
  if(!items.length){$("#cartItems").innerHTML='<div class="cart-empty"><span>🛍️</span>Giỏ hàng đang trống.<br>Chọn một mẫu đồ xinh nhé!</div>';$("#checkoutBtn").disabled=true;$("#checkoutBtn").style.opacity=".5";}
  else{
    $("#checkoutBtn").disabled=false;$("#checkoutBtn").style.opacity="1";
    $("#cartItems").innerHTML=items.map(item=>`
      <div class="cart-line">
        <img src="${item.product.image}" alt="${item.product.name}">
        <div><h4>${item.product.name}</h4><small>Màu: ${item.color} · Size: ${item.size}</small><p>${money(item.product.price)}</p>
          <div class="quantity-control"><button data-qty="-1" data-key="${item.key}" aria-label="Giảm số lượng">−</button><b>${item.qty}</b><button data-qty="1" data-key="${item.key}" aria-label="Tăng số lượng">+</button></div>
        </div><button class="remove-item" data-remove="${item.key}" aria-label="Xóa sản phẩm">×</button>
      </div>`).join("");
  }
}
function openCart(){ $("#cartDrawer").classList.add("open"); $("#overlay").classList.add("show"); document.body.style.overflow="hidden"; }
function closePanels(){ $("#cartDrawer").classList.remove("open"); $("#overlay").classList.remove("show"); document.body.style.overflow=""; }
function openModal(id){ $(id).classList.add("open"); $("#overlay").classList.add("show"); document.body.style.overflow="hidden"; }
function closeModal(){ document.querySelectorAll(".modal.open").forEach(m=>m.classList.remove("open")); closePanels(); }
function showProduct(productId){
  const p=products.find(item=>item.id===Number(productId)); if(!p)return; activeProduct=p;
  $("#modalProductContent").innerHTML=`
    <img src="${p.image}" alt="${p.name}">
    <div><span class="eyebrow">${p.categoryName.toUpperCase()} · MÂY TOLE</span><h2 id="modalProductName">${p.name}</h2>
      <div class="modal-price">${money(p.price)} ${p.oldPrice?`<small class="old-price">${money(p.oldPrice)}</small>`:""}</div>
      <p>${p.description}</p>
      <label class="option-label" for="productColor">Chọn màu sắc</label><select class="option-select" id="productColor">${p.colors.map(c=>`<option>${c}</option>`).join("")}</select>
      <label class="option-label" for="productSize">Chọn kích cỡ</label><select class="option-select" id="productSize">${p.sizes.map(s=>`<option>${s}</option>`).join("")}</select>
      <button class="btn btn-primary modal-add" id="modalAddBtn">Thêm vào giỏ hàng →</button>
    </div>`;
  openModal("#productModal");
}
function updateQuantity(key,change){
  const item=cart.find(i=>i.key===key); if(!item)return;
  item.qty+=change; if(item.qty<=0)cart=cart.filter(i=>i.key!==key);
  saveCart();renderCart();
}
function openCheckout(){
  if(!cart.length){showToast("Giỏ hàng của bạn đang trống.");return;}
  closePanels(); openModal("#checkoutModal");
}
function placeOrder(event){
  event.preventDefault();
  const order={code:"MT"+Date.now().toString().slice(-7),date:new Date().toLocaleString("vi-VN"),customer:$("#customerName").value.trim(),phone:$("#customerPhone").value.trim(),address:$("#customerAddress").value.trim(),note:$("#customerNote").value.trim(),items:cartDetails(),total:cartDetails().reduce((s,i)=>s+i.product.price*i.qty,0)};
  const orders=JSON.parse(localStorage.getItem("mayToleOrders")||"[]");orders.push(order);localStorage.setItem("mayToleOrders",JSON.stringify(orders));
  cart=[];saveCart();renderCart();$("#checkoutForm").reset();closeModal();
  alert(`Đặt hàng thành công!\\nMã đơn hàng: ${order.code}\\nTổng tiền sản phẩm: ${money(order.total)}\\n\\nĐây là đơn hàng mô phỏng được lưu trên trình duyệt. Cửa hàng cần liên hệ xác nhận nếu triển khai thực tế.`);
}
function setupEvents(){
  $("#searchInput").addEventListener("input",renderProducts);
  $("#categoryFilter").addEventListener("change",renderProducts);
  $("#sortSelect").addEventListener("change",renderProducts);
  $("#searchFocus").addEventListener("click",()=>{document.querySelector("#products").scrollIntoView();$("#searchInput").focus();});
  $("#productGrid").addEventListener("click",e=>{
    const detail=e.target.closest("[data-detail]");const add=e.target.closest("[data-add]");
    if(detail)showProduct(detail.dataset.detail);
    if(add){e.stopPropagation();addToCart(add.dataset.add);}
  });
  document.querySelectorAll(".category-card").forEach(btn=>btn.addEventListener("click",()=>{
    $("#categoryFilter").value=btn.dataset.category;renderProducts();$("#products").scrollIntoView({behavior:"smooth"});
  }));
  $("#openCart").addEventListener("click",openCart);
  $("#closeCart").addEventListener("click",closePanels);
  $("#continueShopping").addEventListener("click",closePanels);
  $("#overlay").addEventListener("click",closeModal);
  document.querySelectorAll("[data-close-modal]").forEach(btn=>btn.addEventListener("click",closeModal));
  $("#cartItems").addEventListener("click",e=>{
    const qty=e.target.closest("[data-qty]"),remove=e.target.closest("[data-remove]");
    if(qty)updateQuantity(qty.dataset.key,Number(qty.dataset.qty));
    if(remove){cart=cart.filter(i=>i.key!==remove.dataset.remove);saveCart();renderCart();}
  });
  $("#modalProductContent").addEventListener("click",e=>{
    if(e.target.id==="modalAddBtn"&&activeProduct){addToCart(activeProduct.id,$("#productColor").value,$("#productSize").value);closeModal();}
  });
  $("#checkoutBtn").addEventListener("click",openCheckout);
  $("#checkoutForm").addEventListener("submit",placeOrder);
  $("#contactForm").addEventListener("submit",e=>{
    e.preventDefault();const messages=JSON.parse(localStorage.getItem("mayToleMessages")||"[]");
    messages.push({name:$("#contactName").value,email:$("#contactEmail").value,message:$("#contactMessage").value,date:new Date().toISOString()});
    localStorage.setItem("mayToleMessages",JSON.stringify(messages));e.target.reset();
    $("#contactFeedback").textContent="Cảm ơn bạn! Lời nhắn đã được lưu trên trình duyệt.";
  });
  $("#menuToggle").addEventListener("click",()=>$("#mainNav").classList.toggle("open"));
  $("#mainNav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#mainNav").classList.remove("open")));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
}
renderProducts();renderCart();setupEvents();
