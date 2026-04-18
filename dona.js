document.addEventListener('DOMContentLoaded', function() {
    // عناصر الصفحات
    const pages = {
        home: document.querySelector('.home'),
        introVideo: document.querySelector('.intro-video'),
        verticalIntro: document.querySelector('.vertical-intro'),
        programIdea: document.querySelector('.program-idea'),
        aboutProgram: document.querySelector('.about-program'),
        startLearning: document.querySelector('.start-learning'),
        lessonDetails: document.querySelector('.lesson-details'),
        lessonsList: document.querySelector('.lessons-list')
    };

    // بيانات الدروس
    const lessonsData = [
        {
            id: 1,
            title: 'مقدمة عن آلة الناي',
            description: 'تعرف على آلة الناي وتاريخها وأجزائها',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>الناي آلة موسيقية شرقية قديمة، تصنع عادة من القصب. تتكون من أنبوبة مفتوحة الطرفين بها ستة ثقوب للأصابع وثقب للإبهام.</p>
                        <p>يعود تاريخ الناي إلى الحضارات القديمة في مصر وبلاد ما بين النهرين، وكان يستخدم في الطقوس الدينية والاحتفالات.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson1.jpg',
                    alt: 'صورة آلة الناي'
                },
               
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هي المادة الأساسية التي يصنع منها الناي؟',
                            options: ['الخشب', 'القصب', 'المعدن'],
                            answer: 1
                        },
                        {
                            question: 'كم عدد ثقوب الناي الأساسية؟',
                            options: ['5', '6', '7'],
                            answer: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 2,
            title: 'الدرس الثاني : المسكه الصحيحه لاله النائ',
            description: 'تعلم الطريقة الصحيحة لمسك آلة الناي',
            sections: [
                {
                    type: 'text',
                    content: `
                      <p>المسكه الصحيحه لآله الناي من خلال رفع الرأس والوجه إلي الأمام والأصابع فوق الثقوب بإحكام والإبهام في اليد اليسري فوق الثقب الخلفي، وإبهام اليد اليمني من الخلف لتثبيت القصبه بين اليدين ،ووضع الطرف الاعلي علي حافة الشفتين من الخارج ،وهي مضمونتين دون الضغط عليهم ويكون الناي مائلاً قليلاً إلي اليمين .</p>
                
                    `
                },
                {
                    type: 'image',
                    content: 'D:\HTML\dona code\New folder\الدرس الاول.e08c487338bfda501517.png',
                    alt: 'طريقة مسك الناي'
                },
                {
                    type: 'video',
                    content: '<iframe width="560" height="315" src="https://www.youtube.com/embed/vbf5EINRSw4?si=ugnYH9vhb1a5kfvW" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'أي يد تكون في الأعلى عند مسك الناي؟',
                            options: ['اليد اليمنى', 'اليد اليسرى', 'يمكن استخدام أي يد'],
                            answer: 1
                        },
                        {
                            question: 'ما هي الوضعية الصحيحة للجسم عند العزف؟',
                            options: ['الجلوس منحنياً', 'الوقوف بشكل مستقيم', 'الاستلقاء'],
                            answer: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 3,
            title: 'أساسيات النفخ في الناي',
            description: 'تعلم تقنيات النفخ الأساسية لإنتاج الصوت',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>يتم النفخ في الناي بزاوية 45 درجة تقريباً، مع توجيه الهواء نحو الحافة الداخلية للفتحة.</p>
                        <p>يجب أن يكون النفخ مستمراً ومنتظماً للحصول على صوت نقي.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson3.jpg',
                    alt: 'طريقة النفخ في الناي'
                },
                {
                    type: 'video',
                    content: 'videos/lesson3.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هي الزاوية المثالية للنفخ في الناي؟',
                            options: ['30 درجة', '45 درجة', '60 درجة'],
                            answer: 1
                        },
                        {
                            question: 'كيف يجب أن يكون النفخ للحصول على صوت نقي؟',
                            options: ['متقطع', 'مستمر ومنتظم', 'سريع جداً'],
                            answer: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 4,
            title: 'النغمات الأساسية',
            description: 'تعلم النغمات الأساسية على آلة الناي',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>يبدأ تعلم النغمات من نغمة "دو" الأساسية، ثم تتدرج إلى بقية النغمات.</p>
                        <p>كل ثقب في الناي ينتج نغمة مختلفة عند تغطيته أو كشفه.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson4.jpg',
                    alt: 'النغمات الأساسية'
                },
                {
                    type: 'video',
                    content: 'videos/lesson4.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هي النغمة الأساسية التي يبدأ منها تعلم الناي؟',
                            options: ['ري', 'مي', 'دو'],
                            answer: 2
                        },
                        {
                            question: 'كيف يتم تغيير النغمة على الناي؟',
                            options: ['بتغيير قوة النفخ', 'بتغطية الثقوب المختلفة', 'بتحريك الشفاه'],
                            answer: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 5,
            title: 'المقامات العربية',
            description: 'تعرف على المقامات العربية الأساسية',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>المقام هو السلم الموسيقي الذي تُبنى عليه القطعة الموسيقية.</p>
                        <p>من أهم المقامات: الراست، النهاوند، البياتي، السيكاه، الحجاز.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson5.jpg',
                    alt: 'المقامات العربية'
                },
                {
                    type: 'video',
                    content: 'videos/lesson5.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هو المقام الذي يوحي بالحزن؟',
                            options: ['الراست', 'النهاوند', 'الحجاز'],
                            answer: 1
                        },
                        {
                            question: 'كم عدد المقامات الأساسية في الموسيقى العربية؟',
                            options: ['5', '7', '9'],
                            answer: 0
                        }
                    ]
                }
            ]
        },
        {
            id: 6,
            title: 'التنقل بين المقامات',
            description: 'كيفية التنقل بسلاسة بين المقامات المختلفة',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>التنقل بين المقامات يحتاج إلى فهم العلاقات بينها.</p>
                        <p>بعض المقامات تتناغم مع بعضها مما يسهل الانتقال بينها.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson6.jpg',
                    alt: 'التنقل بين المقامات'
                },
                {
                    type: 'video',
                    content: 'videos/lesson6.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما الذي يسهل التنقل بين المقامات؟',
                            options: ['فهم العلاقات بينها', 'سرعة العزف', 'قوة النفخ'],
                            answer: 0
                        },
                        {
                            question: 'ما هي التقنية المستخدمة للانتقال بين المقامات؟',
                            options: ['الزغاريد', 'التحويلات', 'النقرات'],
                            answer: 1
                        }
                    ]
                }
            ]
        },
        {
            id: 7,
            title: 'التكنيكات المتقدمة',
            description: 'تقنيات العزف المتقدمة على الناي',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>تشمل التقنيات المتقدمة: الزغاريد، التريل، النقرات.</p>
                        <p>هذه التقنيات تضيف زخارف موسيقية وتعبيرية للعزف.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson7.jpg',
                    alt: 'تقنيات متقدمة'
                },
                {
                    type: 'video',
                    content: 'videos/lesson7.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هي أحد التقنيات المتقدمة في العزف على الناي؟',
                            options: ['الزغاريد', 'الضرب على الآلة', 'الصراخ'],
                            answer: 0
                        },
                        {
                            question: 'ما فائدة التقنيات المتقدمة في العزف؟',
                            options: ['إضافة زخارف موسيقية', 'زيادة سرعة العزف', 'تقليل الجهد'],
                            answer: 0
                        }
                    ]
                }
            ]
        },
        {
            id: 8,
            title: 'العزف مع الإيقاع',
            description: 'كيفية التنسيق بين العزف والإيقاع',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>الإيقاع هو العنصر الأساسي في الموسيقى العربية.</p>
                        <p>يجب فهم دورات الإيقاع و"الدقات" الأساسية.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson8.jpg',
                    alt: 'العزف مع الإيقاع'
                },
                {
                    type: 'video',
                    content: 'videos/lesson8.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هو العنصر الأساسي في الموسيقى العربية؟',
                            options: ['اللحن', 'الإيقاع', 'الكلمات'],
                            answer: 1
                        },
                        {
                            question: 'ما الذي يساعد في تطوير الإحساس بالإيقاع؟',
                            options: ['التمرين مع ميتترونوم', 'العزف بسرعة', 'إغلاق العينين'],
                            answer: 0
                        }
                    ]
                }
            ]
        },
        {
            id: 9,
            title: 'تعلم مقطوعة موسيقية',
            description: 'تطبيق ما تعلمته في عزف مقطوعة كاملة',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>سنقوم بتعلم مقطوعة "ليالي الأنس" الشهيرة.</p>
                        <p>سيتم تقسيم المقطوعة إلى أجزاء صغيرة للتمرين.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson9.jpg',
                    alt: 'مقطوعة موسيقية'
                },
                {
                    type: 'video',
                    content: 'videos/lesson9.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما هي المقطوعة التي سنتعلمها؟',
                            options: ['ليالي الأنس', 'الفجر الجديد', 'أغنية الوطن'],
                            answer: 0
                        },
                        {
                            question: 'كيف يتم تعلم المقطوعة؟',
                            options: ['بتقسيمها لأجزاء صغيرة', 'بعزفها كاملة مرة واحدة', 'بسماعها فقط'],
                            answer: 0
                        }
                    ]
                }
            ]
        },
        {
            id: 10,
            title: 'الارتجال على الناي',
            description: 'أساسيات الارتجال الموسيقي',
            sections: [
                {
                    type: 'text',
                    content: `
                        <p>الارتجال هو روح الموسيقى العربية.</p>
                        <p>يبدأ الارتجال بفهم المقام والإيقاع.</p>
                    `
                },
                {
                    type: 'image',
                    content: 'images/lesson10.jpg',
                    alt: 'الارتجال على الناي'
                },
                {
                    type: 'video',
                    content: 'videos/lesson10.mp4'
                },
                {
                    type: 'test',
                    questions: [
                        {
                            question: 'ما الذي يبدأ به الارتجال؟',
                            options: ['فهم المقام والإيقاع', 'سرعة العزف', 'قوة الصوت'],
                            answer: 0
                        },
                        {
                            question: 'ما الذي يساعد في تطوير مهارة الارتجال؟',
                            options: ['تمرين الجمل الموسيقية', 'حفظ المقطوعات', 'القراءة عن الموسيقى'],
                            answer: 0
                        }
                    ]
                }
            ]
        }
    ];

    // عرض صفحة معينة وإخفاء الباقي
    function showPage(pageName) {
        Object.values(pages).forEach(page => {
            page.classList.remove('active');
        });
        
        pages[pageName].classList.add('active');
        
        if (pageName === 'introVideo') {
            const video = document.querySelector('.intro-video-player');
            video.currentTime = 0;
            video.play();
            
            setTimeout(() => {
                video.pause();
                showPage('verticalIntro');
            }, 3000);
        }
    }

    // عرض دروس ابدأ التعلم
    function renderStartLearning() {
        const container = document.querySelector('.start-learning .lessons-grid');
        container.innerHTML = '';
        
        lessonsData.forEach(lesson => {
            const lessonCard = document.createElement('div');
            lessonCard.className = 'lesson-card';
            lessonCard.innerHTML = `
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
            `;
            
            lessonCard.addEventListener('click', () => {
                showLessonDetails(lesson.id);
            });
            
            container.appendChild(lessonCard);
        });
    }

    // عرض دروس قائمة الدروس
    function renderLessonsList() {
        const container = document.querySelector('.lessons-list .lessons-grid');
        container.innerHTML = '';
        
        lessonsData.forEach(lesson => {
            const lessonCard = document.createElement('div');
            lessonCard.className = 'lesson-card';
            lessonCard.innerHTML = `
                <h3>${lesson.title}</h3>
                <p>${lesson.description}</p>
            `;
            
            lessonCard.addEventListener('click', () => {
                showLessonDetails(lesson.id);
            });
            
            container.appendChild(lessonCard);
        });

        // وظيفة البحث
        const searchInput = document.querySelector('.lessons-list .search-box input');
        searchInput.addEventListener('input', function() {
            const searchTerm = this.value.toLowerCase();
            const allLessons = document.querySelectorAll('.lessons-list .lesson-card');
            
            allLessons.forEach(lesson => {
                const title = lesson.querySelector('h3').textContent.toLowerCase();
                const description = lesson.querySelector('p').textContent.toLowerCase();
                
                if (title.includes(searchTerm) || description.includes(searchTerm)) {
                    lesson.style.display = 'block';
                } else {
                    lesson.style.display = 'none';
                }
            });
        });
    }

    // عرض تفاصيل الدرس
    function showLessonDetails(lessonId) {
        const lesson = lessonsData.find(l => l.id === lessonId);
        const lessonDetailsContainer = document.querySelector('.lesson-details .container');
        
        // مسح المحتوى القديم
        lessonDetailsContainer.querySelector('.lesson-header').innerHTML = `
            <h2 class="lesson-title">${lesson.title}</h2>
        `;
        
        let contentHTML = '';
        let currentSectionIndex = 0;
        
        // بناء محتوى الدرس
        function buildLessonContent() {
            contentHTML = '';
            
            if (currentSectionIndex < lesson.sections.length) {
                const section = lesson.sections[currentSectionIndex];
                
                switch(section.type) {
                    case 'text':
                        contentHTML = `
                            <div class="lesson-text-content">
                                ${section.content}
                            </div>
                        `;
                        break;
                    case 'image':
                        contentHTML = `
                            <div class="lesson-image">
                                <img src="${section.content}" alt="${section.alt}">
                            </div>
                        `;
                        break;
                    case 'video':
                        contentHTML = `
                            <div class="lesson-video-container">
                                <video controls class="lesson-video">
                                    <source src="${section.content}" type="video/mp4">
                                    متصفحك لا يدعم تشغيل الفيديو
                                </video>
                            </div>
                        `;
                        break;
                    case 'test':
                        let questionsHTML = '';
                        section.questions.forEach((q, i) => {
                            let optionsHTML = '';
                            q.options.forEach((opt, j) => {
                                optionsHTML += `
                                    <label class="test-option">
                                        <input type="radio" name="q${i}" value="${j}">
                                        ${opt}
                                    </label>
                                `;
                            });
                            
                            questionsHTML += `
                                <div class="test-question">
                                    <p>${i+1}. ${q.question}</p>
                                    <div class="test-options">${optionsHTML}</div>
                                </div>
                            `;
                        });
                        
                        contentHTML = `
                            <div class="test-yourself">
                                <h3>اختبر نفسك</h3>
                                <div class="test-yourself-content">
                                    ${questionsHTML}
                                </div>
                                <button class="test-btn">تحقق من الإجابات</button>
                            </div>
                        `;
                        
                        // إضافة حدث للتحقق من الإجابات
                        const testBtn = document.querySelector('.test-btn');
                        if (testBtn) {
                            testBtn.addEventListener('click', function() {
                                section.questions.forEach((q, i) => {
                                    const selectedOption = document.querySelector(`input[name="q${i}"]:checked`);
                                    if (selectedOption) {
                                        if (parseInt(selectedOption.value) === q.answer) {
                                            selectedOption.parentElement.style.color = 'green';
                                        } else {
                                            selectedOption.parentElement.style.color = 'red';
                                        }
                                    }
                                });
                            });
                        }
                        break;
                }
                
                // تحديث واجهة المستخدم
                lessonDetailsContainer.querySelector('.lesson-content').innerHTML = contentHTML;
                
                // إظهار أزرار التنقل
                const navButtons = lessonDetailsContainer.querySelector('.lesson-navigation');
                navButtons.innerHTML = '';
                
                if (currentSectionIndex > 0) {
                    const prevBtn = document.createElement('button');
                    prevBtn.className = 'nav-btn';
                    prevBtn.innerHTML = '<i class="fas fa-arrow-right"></i> السابق';
                    prevBtn.addEventListener('click', () => {
                        currentSectionIndex--;
                        buildLessonContent();
                    });
                    navButtons.appendChild(prevBtn);
                }
                
                if (currentSectionIndex < lesson.sections.length - 1) {
                    const nextBtn = document.createElement('button');
                    nextBtn.className = 'nav-btn';
                    nextBtn.innerHTML = 'التالي <i class="fas fa-arrow-left"></i>';
                    nextBtn.addEventListener('click', () => {
                        currentSectionIndex++;
                        buildLessonContent();
                    });
                    navButtons.appendChild(nextBtn);
                }
                
                // زر العودة للقائمة
                const backBtn = document.createElement('button');
                backBtn.className = 'back-btn';
                backBtn.innerHTML = '<i class="fas fa-arrow-left"></i> العودة';
                backBtn.addEventListener('click', () => {
                    const fromPage = document.querySelector('.start-learning.active') ? 'startLearning' : 'lessonsList';
                    showPage(fromPage);
                });
                navButtons.appendChild(backBtn);
            }
        }
        
        // إنشاء عنصر محتوى الدرس إذا لم يكن موجوداً
        if (!lessonDetailsContainer.querySelector('.lesson-content')) {
            const lessonContent = document.createElement('div');
            lessonContent.className = 'lesson-content';
            lessonDetailsContainer.insertBefore(lessonContent, lessonDetailsContainer.querySelector('.lesson-navigation'));
        }
        
        // بدء بناء المحتوى
        currentSectionIndex = 0;
        buildLessonContent();
        
        showPage('lessonDetails');
    }

    // التنقل بين أقسام المحتوى
    function setupContentNavigation() {
        // فكرة البرنامج
        const programIdeaSections = document.querySelectorAll('.program-idea .content-section');
        document.querySelector('.program-idea .next-section-btn').addEventListener('click', function() {
            programIdeaSections[0].classList.add('hidden');
            programIdeaSections[1].classList.remove('hidden');
        });
        
        document.querySelector('.program-idea .back-section-btn').addEventListener('click', function() {
            programIdeaSections[1].classList.add('hidden');
            programIdeaSections[0].classList.remove('hidden');
        });

        // عن البرنامج
        const aboutProgramSections = document.querySelectorAll('.about-program .content-section');
        document.querySelector('.about-program .next-section-btn').addEventListener('click', function() {
            aboutProgramSections[0].classList.add('hidden');
            aboutProgramSections[1].classList.remove('hidden');
        });
        
        document.querySelector('.about-program .back-section-btn').addEventListener('click', function() {
            aboutProgramSections[1].classList.add('hidden');
            aboutProgramSections[0].classList.remove('hidden');
        });
        
        document.querySelector('.about-program .next-section-btn:nth-of-type(2)').addEventListener('click', function() {
            aboutProgramSections[1].classList.add('hidden');
            aboutProgramSections[2].classList.remove('hidden');
        });
        
        document.querySelector('.about-program .back-section-btn:nth-of-type(2)').addEventListener('click', function() {
            aboutProgramSections[2].classList.add('hidden');
            aboutProgramSections[1].classList.remove('hidden');
        });
    }

    // أحداث النقر
    document.querySelector('.start-journey').addEventListener('click', function() {
        showPage('introVideo');
    });

    document.getElementById('program-idea-btn').addEventListener('click', function() {
        showPage('programIdea');
    });

    document.getElementById('about-program-btn').addEventListener('click', function() {
        showPage('aboutProgram');
    });

    document.getElementById('start-learning-btn').addEventListener('click', function() {
        renderStartLearning();
        showPage('startLearning');
    });

    document.getElementById('lessons-list-btn').addEventListener('click', function() {
        renderLessonsList();
        showPage('lessonsList');
    });

    document.querySelectorAll('.back-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const currentPage = Object.keys(pages).find(key => pages[key].classList.contains('active'));
            
            if (currentPage === 'verticalIntro') {
                showPage('home');
            } else if (currentPage === 'programIdea' || currentPage === 'aboutProgram') {
                showPage('verticalIntro');
            } else if (currentPage === 'startLearning' || currentPage === 'lessonsList') {
                showPage('verticalIntro');
            } else if (currentPage === 'lessonDetails') {
                const fromPage = document.querySelector('.start-learning.active') ? 'startLearning' : 'lessonsList';
                showPage(fromPage);
            }
        });
    });

    // تهيئة الصفحة
    renderStartLearning();
    renderLessonsList();
    setupContentNavigation();
});