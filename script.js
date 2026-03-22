// 轮播功能实现
let slideIndex = 0;
const slides = document.querySelectorAll('.carousel-item');
const indicators = document.querySelectorAll('.indicator');

// 初始化轮播
function initCarousel() {
  // 显示第一张幻灯片
  showSlides(slideIndex);
  
  // 自动播放轮播
  setInterval(() => {
    plusSlides(1);
  }, 5000); // 每5秒切换一次
  
  // 添加鼠标悬停暂停功能
  const carouselContainer = document.querySelector('.carousel-container');
  carouselContainer.addEventListener('mouseenter', () => {
    clearInterval(autoPlayInterval);
  });
  carouselContainer.addEventListener('mouseleave', () => {
    autoPlayInterval = setInterval(() => {
      plusSlides(1);
    }, 5000);
  });
}

// 下一张/上一张幻灯片
function plusSlides(n) {
  slideIndex += n;
  showSlides(slideIndex);
}

// 显示指定幻灯片
function currentSlide(n) {
  slideIndex = n - 1;
  showSlides(slideIndex);
}

// 显示幻灯片函数
function showSlides(n) {
  if (n >= slides.length) { slideIndex = 0 }
  if (n < 0) { slideIndex = slides.length - 1 }
  
  // 隐藏所有幻灯片
  slides.forEach(slide => slide.classList.remove('active'));
  // 移除所有指示器的激活状态
  indicators.forEach(indicator => indicator.classList.remove('active'));
  
  // 显示当前幻灯片
  slides[slideIndex].classList.add('active');
  // 激活当前指示器
  indicators[slideIndex].classList.add('active');
}

// 照片数据
const photos = [
  { id: 1, src: "https://picsum.photos/300/200?random=1", title: "美丽风景1", category: "scenery", description: "这是一张美丽的风景照片" },
  { id: 2, src: "https://picsum.photos/300/200?random=2", title: "旅行记忆", category: "travel", description: "难忘的旅行回忆" },
  { id: 3, src: "https://picsum.photos/300/200?random=3", title: "生活点滴", category: "life", description: "日常生活的美好瞬间" },
  { id: 4, src: "https://picsum.photos/300/200?random=4", title: "自然之美", category: "scenery", description: "大自然的鬼斧神工" },
  { id: 5, src: "https://picsum.photos/300/200?random=5", title: "城市风光", category: "scenery", description: "现代都市的繁华景象" },
  { id: 6, src: "https://picsum.photos/300/200?random=6", title: "海边日落", category: "travel", description: "浪漫的海边日落" },
  { id: 7, src: "https://picsum.photos/300/200?random=7", title: "山间小径", category: "scenery", description: "宁静的山间小路" },
  { id: 8, src: "https://picsum.photos/300/200?random=8", title: "家庭聚会", category: "life", description: "温馨的家庭时光" },
  { id: 9, src: "https://picsum.photos/300/200?random=9", title: "异国风情", category: "travel", description: "独特的异国文化体验" },
  { id: 10, src: "https://picsum.photos/300/200?random=10", title: "春花秋月", category: "scenery", description: "四季变换的美景" },
  { id: 11, src: "https://picsum.photos/300/200?random=11", title: "童年回忆", category: "life", description: "珍贵的童年时光" },
  { id: 12, src: "https://picsum.photos/300/200?random=12", title: "雪山之巅", category: "scenery", description: "雄伟的雪山景观" }
];

// 渲染照片网格
function renderPhotos(photoArray) {
  const photoGrid = document.getElementById('photoGrid');
  photoGrid.innerHTML = '';
  
  photoArray.forEach(photo => {
    const photoCard = document.createElement('div');
    photoCard.className = 'photo-card';
    photoCard.innerHTML = `
      <img src="${photo.src}" alt="${photo.title}">
      <div class="photo-info">
        <h3>${photo.title}</h3>
        <p>${photo.description}</p>
      </div>
    `;
    
    // 添加点击事件以打开模态框
    photoCard.addEventListener('click', () => openPhotoModal(photo));
    photoGrid.appendChild(photoCard);
  });
}

// 打开照片预览模态框
function openPhotoModal(photo) {
  const modal = document.getElementById('photoModal');
  const modalImg = document.getElementById('modalImage');
  const captionText = document.getElementById('caption');
  
  modal.style.display = 'block';
  modalImg.src = photo.src;
  captionText.innerHTML = `<h3>${photo.title}</h3><p>${photo.description}</p>`;
  
  // 关闭模态框功能
  const closeBtn = document.querySelector('.close');
  closeBtn.onclick = function() {
    modal.style.display = 'none';
  };
  
  // 点击模态框外部区域关闭
  window.onclick = function(event) {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  };
}

// 分类过滤功能
function filterPhotos(category) {
  let filteredPhotos;
  if (category === 'all') {
    filteredPhotos = photos;
  } else {
    filteredPhotos = photos.filter(photo => photo.category === category);
  }
  renderPhotos(filteredPhotos);
}

// 搜索功能
function searchPhotos() {
  const searchTerm = document.getElementById('searchInput').value.toLowerCase();
  if (!searchTerm) {
    renderPhotos(photos);
    return;
  }
  
  const filteredPhotos = photos.filter(photo => 
    photo.title.toLowerCase().includes(searchTerm) || 
    photo.description.toLowerCase().includes(searchTerm) ||
    photo.category.toLowerCase().includes(searchTerm)
  );
  
  if (filteredPhotos.length === 0) {
    // 如果没有找到匹配项，显示提示信息
    const photoGrid = document.getElementById('photoGrid');
    photoGrid.innerHTML = '<div class="no-results">未找到相关照片</div>';
  } else {
    renderPhotos(filteredPhotos);
  }
}

// 留言功能
document.getElementById('messageForm').addEventListener('submit', function(e) {
  e.preventDefault(); // 阻止表单默认提交行为
  
  const name = document.getElementById('name').value.trim();
  const messageContent = document.getElementById('messageContent').value.trim();
  
  // 表单验证
  if (!name) {
    alert('请输入您的姓名！');
    return;
  }
  
  if (messageContent.length < 5) {
    alert('留言内容至少需要5个字符！');
    return;
  }
  
  // 模拟留言成功
  alert('留言成功！');
  
  // 将新留言添加到留言列表
  const messageList = document.getElementById('messageList');
  const newMessageItem = document.createElement('div');
  newMessageItem.className = 'message-item';
  
  const now = new Date();
  const dateStr = now.getFullYear() + '-' + 
                 String(now.getMonth() + 1).padStart(2, '0') + '-' + 
                 String(now.getDate()).padStart(2, '0');
  
  newMessageItem.innerHTML = `
    <h4>${name}</h4>
    <p>${messageContent}</p>
    <small>${dateStr}</small>
  `;
  
  // 在留言列表顶部插入新留言
  const firstChild = messageList.querySelector('h3').nextElementSibling;
  messageList.insertBefore(newMessageItem, firstChild);
  
  // 清空表单
  document.getElementById('name').value = '';
  document.getElementById('messageContent').value = '';
});

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
  // 初始化轮播
  initCarousel();
  
  // 渲染所有照片
  renderPhotos(photos);
  
  // 为分类按钮添加点击事件
  const categoryButtons = document.querySelectorAll('.category-btn');
  categoryButtons.forEach(button => {
    button.addEventListener('click', function() {
      // 移除所有按钮的激活状态
      categoryButtons.forEach(btn => btn.classList.remove('active'));
      // 为当前按钮添加激活状态
      this.classList.add('active');
      // 过滤照片
      filterPhotos(this.getAttribute('data-category'));
    });
  });
  
  // 为搜索框添加回车事件
  document.getElementById('searchInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
      searchPhotos();
    }
  });
});

// 导航滚动功能
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 70, // 减去导航栏高度
        behavior: 'smooth'
      });
    }
  });
});