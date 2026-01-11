import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Music, Video, HardDrive, Globe, Calculator, Layers, Save, Wifi, Cpu, FileAudio, FileVideo } from 'lucide-react';

const MultimediaLesson = () => {
    const [activeSection, setActiveSection] = useState('intro');

    const renderSection = () => {
        switch (activeSection) {
            case 'intro': return <HeroSection />;
            case 'physics': return <PhysicsSection />;
            case 'calculator': return <CalculatorSection />;
            case 'formats': return <FormatsSection />;
            case 'infrastructure': return <InfrastructureSection />;
            case 'reflection': return <ReflectionSection />;
            default: return <HeroSection />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 text-slate-800 font-sans selection:bg-indigo-200">
            <nav className="fixed bottom-0 md:top-0 md:bottom-auto w-full bg-white shadow-lg z-50 px-4 py-3 flex justify-between items-center overflow-x-auto border-t md:border-t-0 md:border-b border-slate-200">
                <div className="flex items-center gap-2 font-bold text-indigo-600 text-xl min-w-max mr-8">
                    <Layers className="w-6 h-6" />
                    <span>7 Клас: Мультимедіа</span>
                </div>

                <div className="flex gap-2 min-w-max mx-auto md:mx-0">
                    <NavButton id="intro" icon={<Play size={18} />} label="Старт" active={activeSection} set={setActiveSection} />
                    <NavButton id="physics" icon={<Music size={18} />} label="Фізика звуку" active={activeSection} set={setActiveSection} />
                    <NavButton id="calculator" icon={<Calculator size={18} />} label="Математика" active={activeSection} set={setActiveSection} />
                    <NavButton id="formats" icon={<Save size={18} />} label="Формати" active={activeSection} set={setActiveSection} />
                    <NavButton id="infrastructure" icon={<Globe size={18} />} label="Інтернет" active={activeSection} set={setActiveSection} />
                    <NavButton id="reflection" icon={<Cpu size={18} />} label="Підсумок" active={activeSection} set={setActiveSection} />
                </div>
            </nav>

            <main className="pt-6 pb-24 md:pt-24 md:pb-12 max-w-5xl mx-auto px-4">
                {renderSection()}
            </main>
        </div>
    );
};

const NavButton = ({ id, icon, label, active, set }) => (
    <button
        onClick={() => set(id)}
        className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-200 text-sm font-medium ${
            active === id
                ? 'bg-indigo-600 text-white shadow-md transform scale-105'
                : 'hover:bg-indigo-50 text-slate-600'
        }`}
    >
        {icon}
        <span className="hidden sm:inline">{label}</span>
    </button>
);

// --- SECTIONS ---

const HeroSection = () => (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-8 animate-fade-in">
        <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
            <div className="relative bg-white p-6 rounded-3xl shadow-xl">
                <Music className="w-24 h-24 text-indigo-600" />
            </div>
        </div>

        <div className="space-y-4 max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight">
                Мультимедіа: <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Цифровий Світ</span>
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed">
                Як комп'ютер чує звук? Чому відео в TikTok завантажується так швидко?
                Та як перетворити фізичну хвилю на нулі та одиниці?
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl mt-12">
            <FeatureCard icon={<HardDrive />} title="Формати" desc="MP3, WAV, MP4 — в чому різниця?" color="bg-blue-100 text-blue-700" />
            <FeatureCard icon={<Wifi />} title="Стрімінг" desc="Як працюють Spotify та YouTube?" color="bg-green-100 text-green-700" />
            <FeatureCard icon={<Calculator />} title="Стиснення" desc="Чому ми 'обманюємо' вуха?" color="bg-orange-100 text-orange-700" />
        </div>
    </div>
);

const FeatureCard = ({ icon, title, desc, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}>
            {React.cloneElement(icon, { size: 24 })}
        </div>
        <h3 className="font-bold text-lg mb-2">{title}</h3>
        <p className="text-slate-500 text-sm">{desc}</p>
    </div>
);

const PhysicsSection = () => {
    const [mode, setMode] = useState('analog'); // analog vs digital

    return (
        <div className="space-y-8">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">Аналог проти Цифри</h2>
                        <p className="text-slate-500">Як ми перетворюємо живу хвилю на комп'ютерний код?</p>
                    </div>
                    <div className="flex bg-slate-100 p-1 rounded-lg">
                        <button
                            onClick={() => setMode('analog')}
                            className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${mode === 'analog' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
                        >
                            Аналоговий (Живий)
                        </button>
                        <button
                            onClick={() => setMode('digital')}
                            className={`px-6 py-2 rounded-md text-sm font-bold transition-all ${mode === 'digital' ? 'bg-white shadow text-indigo-600' : 'text-slate-500'}`}
                        >
                            Цифровий (Код)
                        </button>
                    </div>
                </div>

                <div className="relative h-64 bg-slate-50 rounded-xl border border-slate-200 overflow-hidden flex items-center justify-center">
                    <WaveVisualizer mode={mode} />

                    <div className="absolute bottom-4 right-4 bg-white/90 p-3 rounded-lg text-xs shadow-sm backdrop-blur-sm border border-slate-100">
                        {mode === 'analog' ? (
                            <div className="flex items-center gap-2 text-green-600 font-medium">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                                Неперервна хвиля (Безкінечна точність)
                            </div>
                        ) : (
                            <div className="flex items-center gap-2 text-indigo-600 font-medium">
                                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                                Дискретизація (Сходинки)
                            </div>
                        )}
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8 mt-8">
                    <div className="bg-blue-50 p-6 rounded-2xl">
                        <h3 className="font-bold text-blue-900 mb-2 flex items-center gap-2">
                            <span className="bg-blue-200 w-6 h-6 rounded-full flex items-center justify-center text-xs">1</span>
                            Частота дискретизації
                        </h3>
                        <p className="text-sm text-blue-800 leading-relaxed">
                            Як часто ми робимо "знімок" звуку? <br/>
                            <strong>Стандарт CD:</strong> 44 100 разів на секунду (44.1 кГц). <br/>
                            Чим частіше — тим точніший звук, але більший файл.
                        </p>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-2xl">
                        <h3 className="font-bold text-purple-900 mb-2 flex items-center gap-2">
                            <span className="bg-purple-200 w-6 h-6 rounded-full flex items-center justify-center text-xs">2</span>
                            Глибина кодування (Бітність)
                        </h3>
                        <p className="text-sm text-purple-800 leading-relaxed">
                            Скільки відтінків гучності ми можемо записати? <br/>
                            <strong>16 біт:</strong> 65 536 рівнів (CD якість). <br/>
                            <strong>8 біт:</strong> 256 рівнів (Звук як у Dendy).
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// Canvas drawing component for waves
const WaveVisualizer = ({ mode }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let animationFrameId;
        let offset = 0;

        const render = () => {
            offset += 2; // Speed
            const width = canvas.width;
            const height = canvas.height;
            const centerY = height / 2;

            ctx.clearRect(0, 0, width, height);

            // Draw grid
            ctx.strokeStyle = '#e2e8f0';
            ctx.lineWidth = 1;
            ctx.beginPath();
            for(let i=0; i<width; i+=40) { ctx.moveTo(i,0); ctx.lineTo(i,height); }
            for(let i=0; i<height; i+=40) { ctx.moveTo(0,i); ctx.lineTo(width,i); }
            ctx.stroke();

            ctx.beginPath();
            ctx.lineWidth = 3;
            ctx.strokeStyle = mode === 'analog' ? '#10b981' : '#6366f1'; // Green vs Indigo

            const amplitude = 60;
            const frequency = 0.02;

            for (let x = 0; x < width; x++) {
                const y = centerY + Math.sin((x + offset) * frequency) * amplitude;

                if (mode === 'analog') {
                    if (x === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                } else {
                    // Digital stepping logic
                    const stepSize = 20; // Width of step
                    const quantizedY = Math.round(y / 20) * 20; // Height steps

                    // Draw stepped line
                    if (x === 0) ctx.moveTo(x, quantizedY);

                    // Only draw horizontal lines for steps visually
                    // Simplification for visual effect: draw points
                    if (x % stepSize === 0) {
                        ctx.lineTo(x, quantizedY);
                        ctx.lineTo(x + stepSize, quantizedY);
                    }
                }
            }
            ctx.stroke();

            // If digital, draw sample points
            if (mode === 'digital') {
                ctx.fillStyle = '#6366f1';
                for (let x = 0; x < width; x+=20) {
                    const y = centerY + Math.sin((x + offset) * frequency) * amplitude;
                    const quantizedY = Math.round(y / 20) * 20;
                    ctx.beginPath();
                    ctx.arc(x, quantizedY, 3, 0, Math.PI * 2);
                    ctx.fill();
                }
            }

            animationFrameId = window.requestAnimationFrame(render);
        };

        // Set correct size
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;

        render();
        return () => window.cancelAnimationFrame(animationFrameId);
    }, [mode]);

    return <canvas ref={canvasRef} className="w-full h-full" />;
};

const CalculatorSection = () => {
    const [rate, setRate] = useState(44100);
    const [bits, setBits] = useState(16);
    const [channels, setChannels] = useState(2);
    const [seconds, setSeconds] = useState(60);

    // V = f * b * c * t
    const bitsTotal = rate * bits * channels * seconds;
    const bytesTotal = bitsTotal / 8;
    const megabytes = (bytesTotal / (1024 * 1024)).toFixed(2);

    return (
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="bg-indigo-600 p-6 text-white text-center">
                <h2 className="text-2xl font-bold mb-2">Калькулятор Обсягу Аудіо</h2>
                <p className="opacity-80 font-mono text-sm">Формула: V = f · b · c · t</p>
            </div>

            <div className="p-8 grid md:grid-cols-2 gap-12">
                <div className="space-y-6">
                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Частота (Гц)</label>
                        <select
                            value={rate} onChange={(e) => setRate(Number(e.target.value))}
                            className="w-full p-3 rounded-xl border border-slate-200 bg-slate-50 focus:ring-2 focus:ring-indigo-500 outline-none"
                        >
                            <option value="8000">8 000 (Телефон)</option>
                            <option value="22050">22 050 (Радіо)</option>
                            <option value="44100">44 100 (CD)</option>
                            <option value="48000">48 000 (DVD/Video)</option>
                            <option value="96000">96 000 (Студія)</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Глибина (Біт)</label>
                        <div className="flex gap-2">
                            {[8, 16, 24].map(b => (
                                <button
                                    key={b}
                                    onClick={() => setBits(b)}
                                    className={`flex-1 py-2 rounded-lg text-sm font-medium border ${bits === b ? 'bg-indigo-100 border-indigo-500 text-indigo-700' : 'border-slate-200 text-slate-600'}`}
                                >
                                    {b} біт
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Канали</label>
                        <div className="flex gap-2">
                            <button
                                onClick={() => setChannels(1)}
                                className={`flex-1 py-2 rounded-lg text-sm font-medium border ${channels === 1 ? 'bg-indigo-100 border-indigo-500 text-indigo-700' : 'border-slate-200 text-slate-600'}`}
                            >
                                Моно (1)
                            </button>
                            <button
                                onClick={() => setChannels(2)}
                                className={`flex-1 py-2 rounded-lg text-sm font-medium border ${channels === 2 ? 'bg-indigo-100 border-indigo-500 text-indigo-700' : 'border-slate-200 text-slate-600'}`}
                            >
                                Стерео (2)
                            </button>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="block text-sm font-semibold text-slate-700">Тривалість (секунд): {seconds}с</label>
                        <input
                            type="range" min="1" max="300" value={seconds} onChange={(e) => setSeconds(Number(e.target.value))}
                            className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                        />
                    </div>
                </div>

                <div className="flex flex-col justify-center items-center bg-slate-50 rounded-2xl p-8 border border-slate-100">
                    <h3 className="text-slate-500 text-sm uppercase tracking-wide font-bold mb-4">Результат (без стиснення)</h3>
                    <div className="text-6xl font-black text-indigo-600 mb-2">{megabytes}</div>
                    <div className="text-xl font-medium text-slate-400">МБ</div>

                    <div className="mt-8 pt-6 border-t border-slate-200 w-full">
                        <div className="flex justify-between items-center text-sm">
                            <span className="text-slate-600">В форматі MP3 (стиснення ~10x):</span>
                            <span className="font-bold text-green-600">~{(megabytes/11).toFixed(2)} МБ</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

const FormatsSection = () => (
    <div className="space-y-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-3xl font-bold mb-4">Битва Форматів</h2>
            <p className="text-slate-600">Контейнер — це коробка, Кодек — це спосіб складання речей.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
            <FormatCard
                title="Lossless (Без втрат)"
                subtitle="Як стиснута пружина"
                icon={<HardDrive className="text-blue-500" />}
                formats={['WAV', 'FLAC', 'ALAC']}
                desc="Зберігає кожен біт інформації. Файли великі, якість ідеальна. Якщо пружину розтиснути — вона така сама."
                color="blue"
            />
            <FormatCard
                title="Lossy (З втратами)"
                subtitle="Як сушені фрукти"
                icon={<Layers className="text-orange-500" />}
                formats={['MP3', 'AAC', 'OGG']}
                desc="Видаляє звуки, які ми погано чуємо. Файл у 10 разів менший. Відновити оригінал неможливо (з кураги абрикос не зробиш)."
                color="orange"
            />
        </div>

        <div className="mt-8 bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                <Video className="w-5 h-5 text-indigo-600" />
                Відеоформати: Шпаргалка
            </h3>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-slate-50 text-slate-700">
                    <tr>
                        <th className="p-3 rounded-l-lg">Контейнер</th>
                        <th className="p-3">Використання</th>
                        <th className="p-3 rounded-r-lg">Особливість</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                    <tr>
                        <td className="p-3 font-bold text-indigo-600">.MP4</td>
                        <td className="p-3">YouTube, TikTok, Instagram</td>
                        <td className="p-3 text-slate-500">Універсальний, працює всюди.</td>
                    </tr>
                    <tr>
                        <td className="p-3 font-bold text-indigo-600">.MKV</td>
                        <td className="p-3">Фільми високої якості</td>
                        <td className="p-3 text-slate-500">"Матрьошка". Багато озвучок в одному файлі.</td>
                    </tr>
                    <tr>
                        <td className="p-3 font-bold text-indigo-600">.MOV</td>
                        <td className="p-3">iPhone, Mac, Монтаж</td>
                        <td className="p-3 text-slate-500">Висока якість, але великий розмір.</td>
                    </tr>
                    <tr>
                        <td className="p-3 font-bold text-indigo-600">.WebM</td>
                        <td className="p-3">Сайти, Браузери</td>
                        <td className="p-3 text-slate-500">Створений Google для інтернету.</td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </div>
);

const FormatCard = ({ title, subtitle, icon, formats, desc, color }) => (
    <div className={`bg-white p-6 rounded-2xl border-l-4 shadow-sm hover:shadow-md transition-shadow ${color === 'blue' ? 'border-blue-500' : 'border-orange-500'}`}>
        <div className="flex items-center gap-3 mb-4">
            <div className={`p-3 rounded-full ${color === 'blue' ? 'bg-blue-50' : 'bg-orange-50'}`}>
                {icon}
            </div>
            <div>
                <h3 className="font-bold text-lg">{title}</h3>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{subtitle}</p>
            </div>
        </div>
        <div className="flex gap-2 mb-4">
            {formats.map(f => (
                <span key={f} className={`px-2 py-1 rounded text-xs font-bold ${color === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'}`}>
          {f}
        </span>
            ))}
        </div>
        <p className="text-slate-600 text-sm leading-relaxed">{desc}</p>
    </div>
);

const InfrastructureSection = () => (
    <div className="grid md:grid-cols-2 gap-8 items-center">
        <div className="space-y-6">
            <h2 className="text-3xl font-bold text-slate-900">Інтернет — це океан кабелів</h2>
            <p className="text-slate-600 text-lg leading-relaxed">
                Думаєте, "хмара" — це в небі? Ні! 99% трафіку (ваші повідомлення, відео, ігри) передаються через кабелі товщиною з садовий шланг, що лежать на дні океанів.
            </p>

            <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100">
                <h3 className="font-bold text-indigo-900 mb-2">Завдання для дослідження:</h3>
                <ol className="list-decimal list-inside space-y-2 text-indigo-800 text-sm">
                    <li>Перейдіть на карту кабелів.</li>
                    <li>Знайдіть кабель, що з'єднує Європу та Америку.</li>
                    <li>Дізнайтеся, коли його проклали.</li>
                </ol>
                <a
                    href="https://www.submarinecablemap.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 bg-indigo-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                >
                    <Globe size={18} /> Відкрити Submarine Cable Map
                </a>
            </div>
        </div>

        <div className="bg-slate-900 p-8 rounded-3xl text-white relative overflow-hidden h-80 flex items-center justify-center">
            <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
            <div className="relative z-10 text-center space-y-4">
                <div className="w-20 h-20 bg-blue-500 rounded-full mx-auto animate-pulse flex items-center justify-center blur-md absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                <Globe className="w-24 h-24 mx-auto text-blue-400 relative z-20" />
                <p className="font-mono text-sm text-blue-200">Data Center Connection...</p>
            </div>
        </div>
    </div>
);

const ReflectionSection = () => (
    <div className="max-w-2xl mx-auto text-center space-y-8">
        <h2 className="text-3xl font-bold">Рефлексія "Світлофор"</h2>
        <p className="text-slate-600">Як ви зрозуміли тему сьогоднішнього уроку?</p>

        <div className="grid grid-cols-1 gap-4">
            <ReflectionOption color="bg-green-100 border-green-500 hover:bg-green-200" icon="🟢" title="Все зрозуміло" desc="Я розумію різницю форматів і можу конвертувати файли." />
            <ReflectionOption color="bg-yellow-100 border-yellow-500 hover:bg-yellow-200" icon="🟡" title="Є питання" desc="Я зрозумів ідею, але треба ще потренуватися з розрахунками." />
            <ReflectionOption color="bg-red-100 border-red-500 hover:bg-red-200" icon="🔴" title="Складно" desc="Мені важко зрозуміти технічні деталі про біти та частоту." />
        </div>

        <div className="pt-8 border-t border-slate-200">
            <h3 className="font-bold text-lg mb-4">Домашнє завдання</h3>
            <div className="bg-white p-6 rounded-2xl shadow-sm text-left grid gap-4">
                <div className="flex items-start gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg"><Music size={18} /></div>
                    <div>
                        <span className="font-bold block text-sm">Творче завдання</span>
                        <span className="text-sm text-slate-600">Створити музичний трек за допомогою ШІ (Suno або Chrome Music Lab).</span>
                    </div>
                </div>
                <div className="flex items-start gap-3">
                    <div className="bg-slate-100 p-2 rounded-lg"><Calculator size={18} /></div>
                    <div>
                        <span className="font-bold block text-sm">Інженерне завдання</span>
                        <span className="text-sm text-slate-600">Порівняти розмір одного й того самого запису у форматах WAV та MP3.</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
);

const ReflectionOption = ({ color, icon, title, desc }) => (
    <button className={`w-full text-left p-4 rounded-xl border-l-4 transition-all ${color} group`}>
        <div className="flex items-center gap-3">
            <span className="text-2xl">{icon}</span>
            <div>
                <h4 className="font-bold text-slate-800 group-hover:text-slate-900">{title}</h4>
                <p className="text-sm text-slate-600 group-hover:text-slate-700">{desc}</p>
            </div>
        </div>
    </button>
);

export default MultimediaLesson;
