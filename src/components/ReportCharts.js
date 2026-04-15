import React, { useState } from 'react';
import { 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend, Area, AreaChart, Sector
} from 'recharts';

const renderActiveShape = (props) => {
  const RADIAN = Math.PI / 180;
  const { cx, cy, midAngle, innerRadius, outerRadius, startAngle, endAngle, fill, payload, percent, value } = props;
  const sin = Math.sin(-RADIAN * midAngle);
  const cos = Math.cos(-RADIAN * midAngle);
  const sx = cx + (outerRadius + 10) * cos;
  const sy = cy + (outerRadius + 10) * sin;
  const mx = cx + (outerRadius + 30) * cos;
  const my = cy + (outerRadius + 30) * sin;
  const ex = mx + (cos >= 0 ? 1 : -1) * 22;
  const ey = my;
  const textAnchor = cos >= 0 ? 'start' : 'end';

  return (
    <g>
      <text x={cx} y={cy} dy={8} textAnchor="middle" fill={fill} className="text-xl font-bold tracking-widest">
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 8}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        className="transition-all duration-100 ease-out drop-shadow-md"
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 12}
        outerRadius={outerRadius + 18}
        fill={fill}
        className="transition-all duration-100 ease-out"
      />
      <path d={`M${sx},${sy}L${mx},${my}L${ex},${ey}`} stroke={fill} fill="none" className="drop-shadow-sm transition-all duration-100" />
      <circle cx={ex} cy={ey} r={2} fill={fill} stroke="none" className="transition-all duration-100" />
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} textAnchor={textAnchor} fill="#00b4d8" className="font-bold">{`${value} Events`}</text>
      <text x={ex + (cos >= 0 ? 1 : -1) * 12} y={ey} dy={18} textAnchor={textAnchor} fill="#a1c9ff" className="text-xs font-semibold">
        {`(${(percent * 100).toFixed(0)}%)`}
      </text>
    </g>
  );
};

const ReportCharts = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const onPieEnter = (_, index) => {
    setActiveIndex(index);
  };

  if (!data) return <div className="text-center p-4">No data available</div>;

  // Parse strings to JSON safely if needed
  let timeSeries = [];
  try {
    timeSeries = typeof data.timeSeriesData === 'string' ? JSON.parse(data.timeSeriesData) : (data.timeSeriesData || []);
  } catch (e) {
    console.error("Error parsing timeSeriesData", e);
  }

  let distribution = {};
  try {
    distribution = typeof data.distributionData === 'string' ? JSON.parse(data.distributionData) : (data.distributionData || {});
  } catch (e) {
    console.error("Error parsing distributionData", e);
  }

  // Convert distribution object into array for PieChart
  const pieData = Object.keys(distribution).map(key => ({
    name: key,
    value: distribution[key]
  }));

  // Colors based on logo gradient (Cyan -> Purple -> Pink)
  const COLORS = {
    'stress': '#f72585',     // Logo Pink
    'neutral': '#7209b7',    // Logo Purple
    'healthy': '#00b4d8'     // Logo Cyan
  };
  
  const DEFAULT_COLORS = ['#00b4d8', '#4361ee', '#7209b7', '#f72585'];

  // Normalize Average Status (0 to 100)
  const avg = Number(data.averageStatus) || 0;

  // Determine progress bar color based on avg status
  let barColor = '#f72585'; // low (Stress)
  if (avg >= 70) barColor = '#00b4d8'; // high (Healthy)
  else if (avg >= 40) barColor = '#7209b7'; // medium (Neutral)

  return (
    <div className="w-full space-y-6">
      {/* Overview / Global Metrics */}
      <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 dark:border-gray-700">
        <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
          <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ backgroundColor: '#E4E1E9', color: '#2E3A8C' }}>📊</span>
          Average Status
        </h3>
        <div className="flex items-center space-x-6">
          <div className="flex-1 w-full bg-gray-100 dark:bg-gray-700 rounded-full h-8 p-1 shadow-inner">
            <div 
              className="h-full rounded-full flex items-center justify-end px-4 text-sm font-extrabold text-white transition-all duration-[1500ms] ease-out shadow-md"
              style={{ 
                width: `${Math.max(avg, 5)}%`,
                backgroundColor: barColor 
              }}
            >
              {avg.toFixed(1)}%
            </div>
          </div>
          <span className="text-3xl font-black text-transparent bg-clip-text drop-shadow-sm" style={{ backgroundImage: `linear-gradient(to right, #00b4d8, #f72585)` }}>{avg.toFixed(1)}</span>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4">
        
        {/* Trend Line Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ backgroundColor: '#E4E1E9', color: '#2E3A8C' }}>📈</span>
            Trend Timeline
          </h3>
          <div className="w-full h-72">
            {timeSeries.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={timeSeries} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorV" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#7209b7" stopOpacity={0.6}/>
                      <stop offset="95%" stopColor="#00b4d8" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="lineColor" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#00b4d8"/>
                      <stop offset="50%" stopColor="#7209b7"/>
                      <stop offset="100%" stopColor="#f72585"/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.3} vertical={false} />
                  <XAxis dataKey="T" tick={{fontSize: 12, fill: '#77767D'}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{fontSize: 12, fill: '#77767D'}} axisLine={false} tickLine={false} dx={-10} />
                  <RechartsTooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', padding: '12px 16px' }}
                    itemStyle={{ fontWeight: 'bold' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="V" 
                    stroke="url(#lineColor)" 
                    strokeWidth={4}
                    fillOpacity={1} 
                    fill="url(#colorV)" 
                    activeDot={{r: 8, stroke: '#fff', strokeWidth: 3, fill: '#f72585'}}
                    animationDuration={1500}
                    animationEasing="ease-out"
                  />
                </AreaChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 bg-gray-50 rounded-2xl">No timeline data</div>
            )}
          </div>
        </div>

        {/* Distribution Pie Chart */}
        <div className="bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-700 dark:border-gray-700">
          <h3 className="text-xl font-bold text-gray-800 dark:text-gray-200 mb-6 flex items-center gap-2">
            <span className="w-8 h-8 rounded-full flex items-center justify-center text-sm" style={{ backgroundColor: '#E4E1E9', color: '#2E3A8C' }}>🎯</span>
            Emotion Distribution
          </h3>
          <div className="w-full h-72">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={8}
                    dataKey="value"
                    animationDuration={1500}
                    animationBegin={200}
                    stroke="none"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    labelLine={{ stroke: '#9ca3af', strokeWidth: 1 }}
                  >
                    {pieData.map((entry, index) => (
                      <Cell 
                        key={`cell-${index}`} 
                        fill={COLORS[(entry.name || '').toString().toLowerCase()] || DEFAULT_COLORS[index % DEFAULT_COLORS.length]} 
                        className="cursor-pointer hover:opacity-80 transition-opacity duration-100 drop-shadow-sm"
                      />
                    ))}
                  </Pie>
                  {/* Legend is not needed because of active shape labels, but keeping it small for accessibility */}
                  <Legend verticalAlign="bottom" height={20} iconType="circle" wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="flex items-center justify-center h-full text-gray-400 bg-gray-50 rounded-2xl">No distribution data</div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReportCharts;
