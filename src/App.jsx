import React, { useState, useEffect } from 'react';
import { Search, User, CreditCard, Loader2, Award, AlertTriangle, Laugh, CheckCircle2, ShieldCheck } from 'lucide-react';

// 搞笑的随机结果库
const JOKE_RESULTS = [
  {
    score: "750分 (满分)",
    level: "文曲星下凡",
    comment: "经人工紧急复核，您的答卷堪称完美！特别是语文作文，把阅卷组长感动得当场老泪纵横。清北招生办正在为您大打出手，请保持手机畅通！",
    color: "text-red-600",
    bg: "bg-red-50"
  },
  {
    score: "-15分",
    level: "卷面艺术家",
    comment: "您的答题卡涂得极具抽象派艺术风格，阅卷机硬是扫出了一幅《蒙娜丽莎》。因擅自将文化课考成美术课，特扣除15分卷面破坏费。",
    color: "text-pink-500",
    bg: "bg-pink-50"
  },
  {
    score: "0分 (奇迹)",
    level: "反向预言家",
    comment: "震惊！您居然完美避开了所有正确答案！据统计，全蒙错的概率比中一千万彩票还低。建议立刻出门买双色球，不要在读书上浪费您的玄学天赋了！",
    color: "text-blue-500",
    bg: "bg-blue-50"
  },
  {
    score: "9999分",
    level: "降维打击",
    comment: "您的数学最后一道大题解法过于超前，不仅算出了正确答案，还顺手证明了哥德巴赫猜想。中科院连夜派专机接您，明天不用上学了，直接去当院士！",
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    score: "666分",
    level: "锦鲤本鲤",
    comment: "系统回放考场监控发现，您的选择题全靠丢橡皮擦，但竟然神奇地全对！牛顿的棺材板已经压不住了，概率学因您而彻底改写！",
    color: "text-emerald-500",
    bg: "bg-emerald-50"
  },
  {
    score: "♾️ (无穷大)",
    level: "全宇宙状元",
    comment: "警告！您的英语试卷由于使用了外星高等文明语言，导致阅卷系统主机直接烧毁。地球已经容不下您的才华了，准备代表人类去和外星人建交吧！",
    color: "text-yellow-600",
    bg: "bg-yellow-50"
  }
];

const LOADING_MESSAGES = [
  "正在通过政务专网连接省级教育考试院数据库...",
  "正在校验考生姓名与证件号一致性...",
  "正在调取各科目阅卷机读原始数据...",
  "正在进行总分核算与全省排名对比...",
  "正在生成防伪电子成绩单与录取建议...",
  "数据加载完成，正在解除系统加密..."
];

export default function App() {
  const [name, setName] = useState('');
  const [idNumber, setIdNumber] = useState('');
  const [status, setStatus] = useState('idle'); // idle, loading, result
  const [loadingStep, setLoadingStep] = useState(0);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('请输入考生姓名');
      return;
    }
    if (!idNumber.trim()) {
      setError('请输入考生号/身份证号');
      return;
    }
    
    setError('');
    setStatus('loading');
    setLoadingStep(0);
    
    // 随机抽取一个搞笑结果
    const randomResult = JOKE_RESULTS[Math.floor(Math.random() * JOKE_RESULTS.length)];
    setResult(randomResult);
  };

  useEffect(() => {
    let timer;
    if (status === 'loading') {
      if (loadingStep < LOADING_MESSAGES.length - 1) {
        // 模拟加载步骤，每步时间逐渐变长，制造紧张感
        const delay = 800 + Math.random() * 1000;
        timer = setTimeout(() => {
          setLoadingStep(prev => prev + 1);
        }, delay);
      } else {
        // 最后一步后显示结果
        timer = setTimeout(() => {
          setStatus('result');
        }, 1500);
      }
    }
    return () => clearTimeout(timer);
  }, [status, loadingStep]);

  const resetForm = () => {
    setName('');
    setIdNumber('');
    setStatus('idle');
    setLoadingStep(0);
    setResult(null);
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800 selection:bg-blue-200">
      {/* 伪装的官方顶部导航 */}
      <header className="bg-blue-700 text-white shadow-md">
        <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-8 w-8 text-blue-200" />
            <div>
              <h1 className="text-xl font-bold tracking-wider">全省教育考试统考成绩查询系统</h1>
              <p className="text-xs text-blue-200 opacity-80">Provincial Education Examination Score Inquiry System</p>
            </div>
          </div>
          <div className="hidden sm:block text-sm opacity-80">
            服务热线：400-888-8888
          </div>
        </div>
      </header>

      <main className="max-w-md mx-auto mt-10 p-4">
        {status === 'idle' && (
          <div className="bg-white rounded-lg shadow-lg border-t-4 border-blue-600 overflow-hidden animate-in fade-in zoom-in duration-300">
            <div className="p-6 border-b border-gray-100 bg-gray-50">
              <h2 className="text-2xl font-bold text-center text-gray-800">2026年普通高校招生<br/><span className="text-blue-600">文化课统一考试成绩查询</span></h2>
              <p className="text-xs text-center text-gray-500 mt-2">（请确保输入的信息与准考证一致）</p>
            </div>
            
            <form onSubmit={handleSearch} className="p-6 space-y-6">
              {error && (
                <div className="bg-red-50 border-l-4 border-red-500 p-3 flex items-start space-x-2">
                  <AlertTriangle className="h-5 w-5 text-red-500 shrink-0" />
                  <span className="text-sm text-red-700">{error}</span>
                </div>
              )}

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">考生姓名</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                      placeholder="请输入真实姓名"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">考生号 / 身份证号</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <CreditCard className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                      type="text"
                      className="block w-full pl-10 pr-3 py-3 border border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition-colors"
                      placeholder="请输入14位考生号或18位身份证号"
                      value={idNumber}
                      onChange={(e) => setIdNumber(e.target.value)}
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1">* 请务必准确输入，以免查询不到结果</p>
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex justify-center items-center space-x-2 py-3 px-4 border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all active:scale-95"
              >
                <Search className="h-5 w-5" />
                <span>立即查询</span>
              </button>
            </form>
          </div>
        )}

        {status === 'loading' && (
          <div className="bg-white rounded-lg shadow-lg p-8 text-center animate-in fade-in duration-300">
            <Loader2 className="h-16 w-16 text-blue-600 animate-spin mx-auto mb-6" />
            <h3 className="text-xl font-semibold text-gray-800 mb-2">系统查询中...</h3>
            
            <div className="h-2 w-full bg-gray-200 rounded-full overflow-hidden mt-6 mb-4">
              <div 
                className="h-full bg-blue-600 transition-all duration-500 ease-out"
                style={{ width: `${((loadingStep + 1) / LOADING_MESSAGES.length) * 100}%` }}
              ></div>
            </div>
            
            <p className={`text-sm transition-all duration-300 ${
              loadingStep === 4 ? 'text-red-500 font-bold scale-105' : 'text-gray-500'
            }`}>
              {LOADING_MESSAGES[loadingStep]}
            </p>
            <p className="text-xs text-gray-400 mt-8">查询高峰期，请勿刷新页面</p>
          </div>
        )}

        {status === 'result' && result && (
          <div className="animate-in zoom-in slide-in-from-bottom-4 duration-500">
            <div className={`rounded-t-lg p-6 text-center shadow-lg ${result.bg} border-t-8 border-current ${result.color} relative overflow-hidden`}>
              {/* 装饰背景元素 */}
              <div className="absolute top-0 right-0 -mt-4 -mr-4 opacity-10">
                <Award className="w-32 h-32" />
              </div>
              
              <Laugh className={`h-16 w-16 mx-auto mb-4 ${result.color} animate-bounce`} />
              <h2 className="text-2xl font-extrabold text-gray-800 mb-1">查询结果出炉</h2>
              <p className="text-sm font-medium text-gray-500 mb-6">尊敬的考生 <span className="text-blue-600 text-lg font-bold">{name}</span>，您的预测结果如下：</p>
              
              <div className="bg-white rounded-xl shadow-inner p-6 mb-6 transform transition hover:scale-105">
                <div className="text-sm text-gray-500 mb-1">综合预测成绩</div>
                <div className={`text-5xl font-black ${result.color} tracking-tight`}>{result.score}</div>
                
                <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
                  <span className="text-gray-500">潜力评级</span>
                  <span className={`font-bold px-3 py-1 rounded-full text-sm ${result.bg} ${result.color}`}>
                    {result.level}
                  </span>
                </div>
              </div>

              <div className="text-left bg-white bg-opacity-60 rounded-lg p-4 shadow-sm border border-white">
                <h4 className="font-bold text-gray-800 mb-2 flex items-center">
                  <CheckCircle2 className="w-4 h-4 mr-1 text-green-500" />
                  系统专属评语：
                </h4>
                <p className="text-gray-700 leading-relaxed indent-2">
                  {result.comment}
                </p>
              </div>
            </div>
            
            <div className="bg-white rounded-b-lg p-6 shadow-lg border-t border-gray-100">
              <button
                onClick={resetForm}
                className="w-full flex justify-center items-center py-3 px-4 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                返回重新查询 (整蛊下一个)
              </button>
            </div>
            
            <div className="mt-8 text-center text-xs text-gray-400">
              <p>🤣 本页面纯属娱乐恶搞，请勿当真！</p>
              <p className="mt-1 font-bold text-blue-500">祝各位考生金榜题名</p>
            </div>
          </div>
        )}
      </main>
      
      {/* 底部版权 - 增加真实感 */}
      {status === 'idle' && (
        <footer className="mt-20 pb-8 text-center text-xs text-gray-400">
          <p>版权所有 © 2026 省级教育招生考试中心 (伪)</p>
          <p className="mt-1">ICP备案号：考字[2026]888888号-1</p>
          <p className="mt-4 text-blue-300">山东省科技职业技术学院 严禁外传</p>
        </footer>
      )}
    </div>
  );
}