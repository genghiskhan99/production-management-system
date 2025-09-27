import React, { useState, useEffect } from 'react';

// --- CONFIGURATION ---
const API_BASE_URL = 'http://127.0.0.1:8000';

// --- SVG ICONS ---
const Plus = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>;
const Settings = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-4.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 0 2l-.15.08a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h4.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l-.22-.38a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1 0-2l.15-.08a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>;
const X = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const AlertCircle = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line></svg>;


// --- COMPONENTS ---
const KPICard = ({ title, value, unit }) => (
    <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
        <h3 className="text-sm font-medium text-gray-600 mb-2">{title}</h3>
        <div className="flex items-center justify-between">
            <span className="text-2xl font-bold text-gray-900">{value}</span>
            <span className="text-sm font-medium text-gray-500">{unit}</span>
        </div>
    </div>
);

const ProductionRunsTable = ({ runs }) => {
    if (!runs || runs.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Production Runs</h3>
                <p>No production data available.</p>
            </div>
        );
    }
    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Recent Production Runs</h3>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Date</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Raw Materials In</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Finished Goods Out</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Variance (Leakage)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {runs.map((run, index) => (
                            <tr key={index} className="border-b hover:bg-gray-50">
                                <td className="py-3 px-4">{new Date(run.run_date).toLocaleDateString()}</td>
                                <td className="py-3 px-4">{run.raw_materials_in.toLocaleString()} units</td>
                                <td className="py-3 px-4">{run.finished_goods_out.toLocaleString()} units</td>
                                <td className={`py-3 px-4 font-medium ${run.variance > 0 ? 'text-green-600' : 'text-red-600'}`}>{run.variance.toLocaleString()} units</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const InventoryTable = ({ inventory }) => {
    if (!inventory || inventory.length === 0) {
        return (
            <div className="bg-white rounded-lg shadow p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Raw Material Inventory</h3>
                <p>No inventory data available.</p>
            </div>
        );
    }
    return (
        <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Raw Material Inventory</h3>
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b">
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Material</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Current Stock</th>
                            <th className="text-left py-3 px-4 font-medium text-gray-600">Re-order Point</th>
                        </tr>
                    </thead>
                    <tbody>
                        {inventory.map((item, index) => (
                            <tr key={index} className={`border-b hover:bg-gray-50 ${item.current_stock < item.reorder_point ? 'bg-red-50' : ''}`}>
                                <td className="py-3 px-4 font-medium">{item.name}</td>
                                <td className={`py-3 px-4 ${item.current_stock < item.reorder_point ? 'text-red-600 font-bold' : ''}`}>{item.current_stock.toLocaleString()} units</td>
                                <td className="py-3 px-4">{item.reorder_point.toLocaleString()} units</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

const ProductionRunModal = ({ isOpen, onClose, onFormSubmit }) => {
    const [formData, setFormData] = useState({ raw_materials_in: '', finished_goods_out: '', defective_units: '' });
    if (!isOpen) return null;
    const handleChange = (e) => { setFormData({ ...formData, [e.target.name]: e.target.value }); };
    const handleSubmit = (e) => { e.preventDefault(); onFormSubmit(formData); };
    return (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 flex items-center justify-center z-10" onClick={onClose}>
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md" onClick={e => e.stopPropagation()}>
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-900">Log New Production Run</h2>
                    <button onClick={onClose} className="text-gray-600 hover:text-gray-900"><X /></button>
                </div>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4"><label className="block text-gray-700 font-medium mb-2" htmlFor="raw_materials_in">Raw Materials In</label><input className="w-full p-2 border rounded" type="number" name="raw_materials_in" id="raw_materials_in" value={formData.raw_materials_in} onChange={handleChange} required /></div>
                    <div className="mb-4"><label className="block text-gray-700 font-medium mb-2" htmlFor="finished_goods_out">Finished Goods Out</label><input className="w-full p-2 border rounded" type="number" name="finished_goods_out" id="finished_goods_out" value={formData.finished_goods_out} onChange={handleChange} required /></div>
                    <div className="mb-4"><label className="block text-gray-700 font-medium mb-2" htmlFor="defective_units">Defective Units</label><input className="w-full p-2 border rounded" type="number" name="defective_units" id="defective_units" value={formData.defective_units} onChange={handleChange} required /></div>
                    <div className="flex justify-end gap-4 mt-6"><button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 text-gray-800 rounded hover:bg-gray-300">Cancel</button><button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Save Run</button></div>
                </form>
            </div>
        </div>
    );
};

const QuickActions = ({ onLogProductionRun }) => (
    <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
        <div className="flex flex-col gap-3">
            <button onClick={onLogProductionRun} className="w-full flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"><Plus className="w-5 h-5 mr-2" />Log New Production Run</button>
            <a href={`${API_BASE_URL}/admin/`} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center px-4 py-3 bg-gray-600 text-white rounded-md hover:bg-gray-700"><Settings className="w-5 h-5 mr-2" />Manage Data</a>
        </div>
    </div>
);


// --- MAIN APP COMPONENT ---
function App() {
    const [data, setData] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [error, setError] = useState(null);

    const fetchData = async () => {
        setError(null);
        try {
            const [kpiRes, runsRes, inventoryRes] = await Promise.all([
                fetch(`${API_BASE_URL}/api/kpis/`),
                fetch(`${API_BASE_URL}/api/production-runs/`),
                fetch(`${API_BASE_URL}/api/raw-material-inventory/`)
            ]);
            
            if (!kpiRes.ok || !runsRes.ok || !inventoryRes.ok) {
                const errorData = {
                    kpi: kpiRes.statusText,
                    runs: runsRes.statusText,
                    inventory: inventoryRes.statusText
                };
                throw new Error(`One or more network responses were not ok: ${JSON.stringify(errorData)}`);
            }

            const kpiJson = await kpiRes.json();
            const runsJson = await runsRes.json();
            const inventoryJson = await inventoryRes.json();
            
            setData({ kpi: kpiJson, runs: runsJson, inventory: inventoryJson });
        } catch (error) {
            console.error("Failed to fetch dashboard data:", error);
            setError("Could not connect to the backend server. Please make sure it is running and refresh the page.");
        }
    };

    useEffect(() => { fetchData(); }, []);

    const handleLogProductionRun = () => setIsModalOpen(true);
    const handleCloseModal = () => setIsModalOpen(false);

    const handleFormSubmit = async (formData) => {
        try {
            const response = await fetch(`${API_BASE_URL}/api/production-runs/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            if (response.ok) {
                handleCloseModal();
                fetchData(); // Refresh all dashboard data
            } else {
                const errorText = await response.text();
                console.error("Failed to submit form:", errorText);
                alert(`Failed to save production run. Server says: ${errorText}`);
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            alert("Could not connect to the backend to save the data. Please ensure the server is running.");
        }
    };

    if (error) {
        return (
            <div className="p-8">
                <div className="p-4 bg-red-100 text-red-700 rounded text-center flex items-center justify-center">
                    <AlertCircle className="w-5 h-5 mr-2"/>{error}
                </div>
            </div>
        );
    }

    if (!data) {
        return <div className="p-8 text-center text-gray-600">Loading dashboard data...</div>;
    }

    const { kpi, runs, inventory } = data;
    const currentDate = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });

    return (
        <div className="p-4 sm:p-6 lg:p-8 bg-gray-50 min-h-screen">
            <header className="text-center mb-8">
                <h1 className="text-4xl font-bold text-gray-900">Viva Infinity Production Dashboard</h1>
                <p className="text-lg text-gray-600">{currentDate}</p>
            </header>
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    <KPICard title="Total Inventory Value" value={`$${(kpi.inventoryValue?.currentValue || 0).toLocaleString()}`} unit={kpi.inventoryValue?.units}/>
                    <KPICard title="Production (This Month)" value={(kpi.productionThisMonth?.currentValue || 0).toLocaleString()} unit={kpi.productionThisMonth?.units}/>
                    <KPICard title="Overall Leakage Rate" value={`${kpi.overallLeakageRate?.currentValue || 0}%`} unit={kpi.overallLeakageRate?.units}/>
                    <KPICard title="Items Below Re-order Point" value={kpi.lowStockItems?.currentValue || 0} unit={kpi.lowStockItems?.units}/>
                </div>
                <main className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 flex flex-col gap-8">
                        <ProductionRunsTable runs={runs} />
                        <InventoryTable inventory={inventory} />
                    </div>
                    <div className="lg:col-span-1">
                        <QuickActions onLogProductionRun={handleLogProductionRun} />
                    </div>
                </main>
            </div>
            <ProductionRunModal isOpen={isModalOpen} onClose={handleCloseModal} onFormSubmit={handleFormSubmit} />
        </div>
    );
}

export default App;

