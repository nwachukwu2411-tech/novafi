import { useState, useEffect, useRef } from "react";
import {
  Home,
  PieChart,
  ArrowUpRight,
  ArrowDownRight,
  CreditCard,
  Settings,
  LogOut,
  Bell,
  Plus,
  Send,
  Wallet as WalletIcon,
  Clock,
  Search,
  Loader2,
  Moon,
  Sun,
  X,
  User,
  Shield,
  Trash2,
  CheckCircle,
  Lock,
  QrCode,
  Smartphone,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("overview");
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isDark, setIsDark] = useState(true);

  // USER STATE
  const [user, setUser] = useState({
    name: "Guest",
    email: "",
    balance: 0,
    transactions: [],
    password: "", // We need this to verify changes
    twoFactorEnabled: false,
  });

  // MODAL STATES
  const [showModal, setShowModal] = useState(null); // 'deposit', 'transfer', 'withdraw', 'password', '2fa'
  const [amount, setAmount] = useState("");

  // SETTINGS FORM STATES
  const [passForm, setPassForm] = useState({
    current: "",
    new: "",
    confirm: "",
  });
  const [twoFaCode, setTwoFaCode] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const historyRef = useRef(null);

  useEffect(() => {
    if (document.documentElement.classList.contains("dark")) setIsDark(true);
    else {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }

    const savedUser = JSON.parse(localStorage.getItem("novaFi_user"));
    if (savedUser) {
      let cleanBalance = savedUser.balance;
      if (typeof cleanBalance === "string")
        cleanBalance = parseFloat(cleanBalance.replace(/[^0-9.-]+/g, ""));
      setUser({
        ...savedUser,
        balance: cleanBalance || 0,
        transactions: savedUser.transactions || [],
        twoFactorEnabled: savedUser.twoFactorEnabled || false,
      });
    }
  }, []);

  const saveUserToDB = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem("novaFi_user", JSON.stringify(updatedUser));
    const allUsers = JSON.parse(
      localStorage.getItem("novaFi_users_db") || "[]"
    );
    const newAllUsers = allUsers.map((u) =>
      u.email === updatedUser.email ? updatedUser : u
    );
    localStorage.setItem("novaFi_users_db", JSON.stringify(newAllUsers));
  };

  const closeModal = () => {
    setShowModal(null);
    setAmount("");
    setPassForm({ current: "", new: "", confirm: "" });
    setTwoFaCode("");
    setErrorMsg("");
    setSuccessMsg("");
  };

  // --- MONEY TRANSACTIONS ---
  const handleTransaction = (e) => {
    e.preventDefault();
    const val = parseFloat(amount);
    if (!val || val <= 0) return alert("Please enter a valid amount");

    let newBalance = user.balance;
    let type = "";

    if (showModal === "deposit") {
      newBalance += val;
      type = "Deposit";
    } else if (showModal === "withdraw" || showModal === "transfer") {
      if (val > user.balance) return alert("Insufficient funds");
      newBalance -= val;
      type = showModal === "transfer" ? "Transfer" : "Withdraw";
    }

    const newTx = {
      type,
      amount:
        showModal === "deposit"
          ? `+$${val.toLocaleString()}`
          : `-$${val.toLocaleString()}`,
      date: "Just now",
      status: "Completed",
    };

    saveUserToDB({
      ...user,
      balance: newBalance,
      transactions: [newTx, ...user.transactions],
    });
    closeModal();
  };

  // --- PASSWORD CHANGE LOGIC ---
  const handleChangePassword = (e) => {
    e.preventDefault();
    setErrorMsg("");

    // 1. Verify Old Password
    if (passForm.current !== user.password) {
      setErrorMsg("Current password is incorrect.");
      return;
    }
    // 2. Validate New Password
    if (passForm.new.length < 6) {
      setErrorMsg("New password must be at least 6 characters.");
      return;
    }
    if (passForm.new !== passForm.confirm) {
      setErrorMsg("New passwords do not match.");
      return;
    }

    // 3. Save
    saveUserToDB({ ...user, password: passForm.new });
    closeModal();
    alert("Password updated successfully!");
  };

  // --- 2FA LOGIC ---
  const handleToggle2FA = (e) => {
    e.preventDefault();
    if (user.twoFactorEnabled) {
      // Disable it
      if (window.confirm("Disable Two-Factor Authentication?")) {
        saveUserToDB({ ...user, twoFactorEnabled: false });
        closeModal();
      }
    } else {
      // Enable it (Mock validation)
      if (twoFaCode === "123456") {
        saveUserToDB({ ...user, twoFactorEnabled: true });
        closeModal();
        alert("2FA Enabled Successfully!");
      } else {
        setErrorMsg("Invalid code. Try 123456.");
      }
    }
  };

  const handleUpdateName = (e) => {
    e.preventDefault();
    const newName = e.target.name.value;
    if (newName) {
      saveUserToDB({ ...user, name: newName });
      setSuccessMsg("Profile updated successfully");
      setTimeout(() => setSuccessMsg(""), 3000);
    }
  };

  const handleResetDemo = () => {
    if (
      window.confirm(
        "Are you sure? This will wipe all accounts and transactions."
      )
    ) {
      localStorage.clear();
      navigate("/");
    }
  };

  const scrollToHistory = () => {
    setActiveTab("wallet");
    setTimeout(
      () => historyRef.current?.scrollIntoView({ behavior: "smooth" }),
      100
    );
  };

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle("dark");
  };
  const handleLogout = () => {
    navigate("/");
  };

  // MARKET DATA (Unchanged)
  const isMounted = useRef(true);
  const CACHE_KEY = "novaFi_crypto_data";
  const fetchMarketData = async () => {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) {
        const { data, timestamp } = JSON.parse(cached);
        if (Date.now() - timestamp < 60000) {
          setCoins(data);
          setLoading(false);
          return;
        }
      }
      const res = await fetch(
        "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false"
      );
      const data = await res.json();
      if (isMounted.current) {
        setCoins(data);
        setLoading(false);
        localStorage.setItem(
          CACHE_KEY,
          JSON.stringify({ data, timestamp: Date.now() })
        );
      }
    } catch (e) {
      console.error(e);
      setLoading(false);
    }
  };
  useEffect(() => {
    isMounted.current = true;
    if (activeTab === "market") fetchMarketData();
    return () => {
      isMounted.current = false;
    };
  }, [activeTab]);
  const filteredCoins = coins.filter((c) =>
    c.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark text-slate-900 dark:text-white flex transition-colors duration-300 relative">
      {/* --- MODALS --- */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white dark:bg-slate-900 w-full max-w-md rounded-3xl p-6 shadow-2xl border border-gray-200 dark:border-slate-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold capitalize">
                {showModal === "password"
                  ? "Change Password"
                  : showModal === "2fa"
                  ? "Two-Factor Auth"
                  : `${showModal} Funds`}
              </h3>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full"
              >
                <X size={20} />
              </button>
            </div>

            {/* MONEY FORM */}
            {["deposit", "withdraw", "transfer"].includes(showModal) && (
              <form onSubmit={handleTransaction}>
                <div className="mb-6">
                  <label className="block text-sm font-medium mb-2 text-slate-500">
                    Amount (USD)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl font-bold text-slate-400">
                      $
                    </span>
                    <input
                      type="number"
                      value={amount}
                      onChange={(e) => setAmount(e.target.value)}
                      className="w-full pl-10 pr-4 py-4 bg-gray-50 dark:bg-slate-800 rounded-xl text-2xl font-bold focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="0.00"
                      autoFocus
                    />
                  </div>
                </div>
                <button className="w-full py-4 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-all">
                  Confirm {showModal}
                </button>
              </form>
            )}

            {/* PASSWORD FORM */}
            {showModal === "password" && (
              <form onSubmit={handleChangePassword} className="space-y-4">
                {errorMsg && (
                  <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg">
                    {errorMsg}
                  </div>
                )}
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Current Password
                  </label>
                  <input
                    type="password"
                    value={passForm.current}
                    onChange={(e) =>
                      setPassForm({ ...passForm, current: e.target.value })
                    }
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl"
                    placeholder="••••••"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    New Password
                  </label>
                  <input
                    type="password"
                    value={passForm.new}
                    onChange={(e) =>
                      setPassForm({ ...passForm, new: e.target.value })
                    }
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl"
                    placeholder="Min 6 chars"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Confirm New Password
                  </label>
                  <input
                    type="password"
                    value={passForm.confirm}
                    onChange={(e) =>
                      setPassForm({ ...passForm, confirm: e.target.value })
                    }
                    className="w-full p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl"
                    placeholder="••••••"
                  />
                </div>
                <button className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl mt-4">
                  Update Password
                </button>
              </form>
            )}

            {/* 2FA FORM */}
            {showModal === "2fa" && (
              <div className="text-center space-y-6">
                {!user.twoFactorEnabled ? (
                  <>
                    <div className="mx-auto w-32 h-32 bg-white p-2 rounded-xl border border-gray-200">
                      {/* Simulated QR Code (Icon) */}
                      <div className="w-full h-full bg-slate-900 flex items-center justify-center rounded-lg">
                        <QrCode size={64} className="text-white" />
                      </div>
                    </div>
                    <p className="text-sm text-slate-500">
                      Scan this QR code with Google Authenticator, then enter
                      the code below (Use 123456).
                    </p>

                    {errorMsg && (
                      <div className="p-3 bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 text-sm rounded-lg">
                        {errorMsg}
                      </div>
                    )}

                    <div className="relative">
                      <Smartphone
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        size={20}
                      />
                      <input
                        type="text"
                        value={twoFaCode}
                        onChange={(e) => setTwoFaCode(e.target.value)}
                        className="w-full pl-12 p-3 bg-gray-50 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-xl text-center tracking-widest font-mono text-lg"
                        placeholder="000 000"
                      />
                    </div>
                    <button
                      onClick={handleToggle2FA}
                      className="w-full py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl"
                    >
                      Enable 2FA
                    </button>
                  </>
                ) : (
                  <div className="py-8">
                    <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={40} />
                    </div>
                    <h4 className="text-xl font-bold mb-2">2FA is Enabled</h4>
                    <p className="text-slate-500 mb-6">
                      Your account is secured with two-factor authentication.
                    </p>
                    <button
                      onClick={handleToggle2FA}
                      className="w-full py-3 bg-red-100 hover:bg-red-200 text-red-700 font-bold rounded-xl"
                    >
                      Disable 2FA
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SIDEBAR (Unchanged) */}
      <aside className="fixed left-0 top-0 h-screen w-20 lg:w-64 bg-white dark:bg-slate-900 border-r border-gray-200 dark:border-slate-800 hidden md:flex flex-col justify-between z-50">
        <div>
          <Link
            to="/"
            className="h-20 flex items-center justify-center lg:justify-start lg:px-8 border-b border-gray-100 dark:border-slate-800"
          >
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center mr-0 lg:mr-3">
              <span className="text-white font-bold text-xl">N</span>
            </div>
            <span className="text-xl font-bold hidden lg:block">NovaFi</span>
          </Link>
          <nav className="p-4 space-y-2">
            {[
              { id: "overview", icon: Home, label: "Overview" },
              { id: "wallet", icon: WalletIcon, label: "Wallet" },
              { id: "market", icon: PieChart, label: "Market" },
              { id: "settings", icon: Settings, label: "Settings" },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                  activeTab === item.id
                    ? "bg-primary/10 text-primary"
                    : "text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800"
                }`}
              >
                <item.icon size={20} />{" "}
                <span className="font-medium hidden lg:block">
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>
        <div className="p-4">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 p-3 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all"
          >
            <LogOut size={20} />{" "}
            <span className="font-medium hidden lg:block">Log Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 md:ml-20 lg:ml-64 p-4 lg:p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold capitalize">
              {activeTab === "overview"
                ? `Hi, ${user.name.split(" ")[0]}`
                : activeTab}
            </h1>
            <p className="text-slate-500 text-sm">
              Balance:{" "}
              <span className="font-bold text-slate-900 dark:text-white">
                $
                {user.balance.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                })}
              </span>
            </p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-500 hover:bg-gray-100 dark:hover:bg-slate-800 rounded-full"
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div className="w-10 h-10 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
              {user.name[0]}
            </div>
          </div>
        </header>

        {activeTab === "overview" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid md:grid-cols-3 gap-6">
              <div className="p-6 bg-primary text-white rounded-3xl relative overflow-hidden shadow-lg shadow-blue-500/20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-10 -mt-10 blur-2xl"></div>
                <p className="text-blue-100 mb-1 font-medium">Total Balance</p>
                <h2 className="text-4xl font-bold mb-4">
                  $
                  {user.balance.toLocaleString(undefined, {
                    minimumFractionDigits: 2,
                  })}
                </h2>
                <div className="inline-flex items-center gap-1 bg-white/20 px-2 py-1 rounded-lg text-sm">
                  <ArrowUpRight size={16} /> +2.5% today
                </div>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl">
                <p className="text-slate-500 text-sm mb-2">Total Profit</p>
                <h3 className="text-2xl font-bold">+$1,240.50</h3>
              </div>
              <div className="p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl">
                <p className="text-slate-500 text-sm mb-2">Active Assets</p>
                <h3 className="text-2xl font-bold">4 Assets</h3>
              </div>
            </div>
            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-6">Your Assets</h3>
              <div className="space-y-4">
                {[
                  { name: "Bitcoin", s: "BTC", v: "$19,240", c: "+1.2%" },
                  { name: "Ethereum", s: "ETH", v: "$4,120", c: "-0.5%" },
                ].map((a) => (
                  <div
                    key={a.s}
                    className="flex justify-between p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-2xl cursor-pointer"
                  >
                    <div className="flex gap-4 items-center">
                      <div className="w-10 h-10 bg-gray-100 dark:bg-slate-700 rounded-full flex items-center justify-center font-bold">
                        {a.s[0]}
                      </div>
                      <div>
                        <h4 className="font-bold">{a.name}</h4>
                        <p className="text-sm text-slate-500">{a.s}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <h4 className="font-bold">{a.v}</h4>
                      <p
                        className={`text-sm ${
                          a.c.includes("+") ? "text-green-500" : "text-red-500"
                        }`}
                      >
                        {a.c}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "wallet" && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="grid lg:grid-cols-2 gap-8">
              <div className="p-8 rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 text-white shadow-2xl relative overflow-hidden h-64 flex flex-col justify-between border border-slate-700">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <div className="relative z-10">
                  <p className="text-slate-400 text-sm">Available Balance</p>
                  <h3 className="text-3xl font-bold mt-1">
                    $
                    {user.balance.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                    })}
                  </h3>
                </div>
                <div className="relative z-10 flex justify-between items-end">
                  <p className="text-lg tracking-widest">•••• •••• •••• 4289</p>
                  <span className="text-sm text-slate-400">{user.name}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => setShowModal("deposit")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-3 group-hover:bg-green-500 group-hover:text-white transition-all">
                    <Plus size={24} />
                  </div>
                  <span className="font-bold">Deposit</span>
                </button>
                <button
                  onClick={() => setShowModal("transfer")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mb-3 group-hover:bg-blue-500 group-hover:text-white transition-all">
                    <Send size={24} />
                  </div>
                  <span className="font-bold">Transfer</span>
                </button>
                <button
                  onClick={() => setShowModal("withdraw")}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mb-3 group-hover:bg-purple-500 group-hover:text-white transition-all">
                    <ArrowDownRight size={24} />
                  </div>
                  <span className="font-bold">Withdraw</span>
                </button>
                <button
                  onClick={scrollToHistory}
                  className="flex flex-col items-center justify-center p-6 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl hover:border-primary hover:bg-primary/5 transition-all group"
                >
                  <div className="w-12 h-12 bg-orange-500/10 text-orange-500 rounded-full flex items-center justify-center mb-3 group-hover:bg-orange-500 group-hover:text-white transition-all">
                    <Clock size={24} />
                  </div>
                  <span className="font-bold">History</span>
                </button>
              </div>
            </div>
            <div
              ref={historyRef}
              className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl p-6"
            >
              <h3 className="text-xl font-bold mb-6">Recent Transactions</h3>
              {user.transactions && user.transactions.length > 0 ? (
                <div className="space-y-2">
                  {user.transactions.map((tx, i) => (
                    <div
                      key={i}
                      className="flex justify-between items-center p-4 hover:bg-gray-50 dark:hover:bg-slate-700/50 rounded-2xl transition-colors"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.type === "Deposit"
                              ? "bg-green-500/10 text-green-500"
                              : "bg-slate-500/10 text-slate-500"
                          }`}
                        >
                          {tx.type === "Deposit" ? (
                            <ArrowDownRight size={20} />
                          ) : (
                            <Send size={20} />
                          )}
                        </div>
                        <div>
                          <h4 className="font-bold">{tx.type}</h4>
                          <p className="text-sm text-slate-500">{tx.date}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <h4
                          className={`font-bold ${
                            tx.type === "Deposit" ? "text-green-500" : ""
                          }`}
                        >
                          {tx.amount}
                        </h4>
                        <p className="text-xs bg-gray-100 dark:bg-slate-700 px-2 py-1 rounded-full inline-block mt-1">
                          {tx.status}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-center text-slate-500 py-8">
                  No transactions yet.
                </p>
              )}
            </div>
          </div>
        )}

        {activeTab === "market" && (
          <div className="animate-in fade-in duration-500">
            <div className="relative mb-6">
              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={20}
              />
              <input
                type="text"
                placeholder="Search..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white dark:bg-slate-800 rounded-2xl"
              />
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-sm">
              {loading ? (
                <div className="h-40 flex items-center justify-center">
                  <Loader2 className="animate-spin text-primary" />
                </div>
              ) : (
                <table className="w-full text-left">
                  <thead className="bg-gray-50 dark:bg-slate-700/50">
                    <tr>
                      <th className="p-4">Asset</th>
                      <th className="p-4">Price</th>
                      <th className="p-4">Change</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredCoins.map((c) => (
                      <tr key={c.id} className="border-b dark:border-slate-700">
                        <td className="p-4 flex gap-2">
                          <img src={c.image} className="w-6 h-6 rounded-full" />
                          {c.name}
                        </td>
                        <td className="p-4">${c.current_price}</td>
                        <td
                          className={`p-4 ${
                            c.price_change_percentage_24h > 0
                              ? "text-green-500"
                              : "text-red-500"
                          }`}
                        >
                          {c.price_change_percentage_24h?.toFixed(2)}%
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => {
                              setShowModal("deposit");
                              setAmount(1000);
                            }}
                            className="px-4 py-2 bg-primary text-white text-sm font-bold rounded-lg hover:bg-blue-600"
                          >
                            Trade
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* SETTINGS (REAL) */}
        {activeTab === "settings" && (
          <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-500">
            {/* Profile Section */}
            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <User size={20} /> Profile Information
              </h3>
              <form onSubmit={handleUpdateName} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Display Name
                  </label>
                  <input
                    name="name"
                    defaultValue={user.name}
                    className="w-full p-4 bg-gray-50 dark:bg-slate-900 border border-gray-200 dark:border-slate-700 rounded-xl"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">
                    Email (Read Only)
                  </label>
                  <input
                    disabled
                    value={user.email}
                    className="w-full p-4 bg-gray-100 dark:bg-slate-900/50 border border-gray-200 dark:border-slate-700 rounded-xl text-slate-500 cursor-not-allowed"
                  />
                </div>
                <button className="px-6 py-3 bg-primary hover:bg-blue-600 text-white font-bold rounded-xl transition-colors">
                  Update Profile
                </button>
                {successMsg && (
                  <p className="text-green-500 text-sm mt-2 flex items-center gap-1">
                    <CheckCircle size={14} /> {successMsg}
                  </p>
                )}
              </form>
            </div>

            {/* Security Section */}
            <div className="bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Shield size={20} /> Security
              </h3>
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl mb-4">
                <div>
                  <h4 className="font-bold">Two-Factor Authentication</h4>
                  <p className="text-sm text-slate-500">
                    Add an extra layer of security
                  </p>
                </div>
                <button
                  onClick={() => setShowModal("2fa")} // Opens 2FA Modal
                  className={`px-4 py-2 rounded-lg text-sm font-semibold ${
                    user.twoFactorEnabled
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-gray-200 dark:bg-slate-700"
                  }`}
                >
                  {user.twoFactorEnabled ? "Enabled" : "Enable"}
                </button>
              </div>
              <div className="flex justify-between items-center p-4 bg-gray-50 dark:bg-slate-900 rounded-xl">
                <div>
                  <h4 className="font-bold">Change Password</h4>
                  <p className="text-sm text-slate-500">
                    Last changed recently
                  </p>
                </div>
                <button
                  onClick={() => setShowModal("password")} // Opens Password Modal
                  className="px-4 py-2 bg-gray-200 dark:bg-slate-700 rounded-lg text-sm font-semibold"
                >
                  Update
                </button>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/30 rounded-3xl p-6">
              <h3 className="text-xl font-bold mb-4 text-red-600 dark:text-red-400 flex items-center gap-2">
                <Trash2 size={20} /> Danger Zone
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">
                Resetting the demo will wipe all users, transactions, and
                balances from this browser.
              </p>
              <button
                onClick={handleResetDemo}
                className="px-6 py-3 bg-red-100 hover:bg-red-200 dark:bg-red-900/30 dark:hover:bg-red-900/50 text-red-700 dark:text-red-300 font-bold rounded-xl transition-colors"
              >
                Reset Demo Data
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
