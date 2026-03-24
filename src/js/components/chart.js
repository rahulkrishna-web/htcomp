/**
 * HTComp Chart Component
 * D3.js based lightweight chart wrappers.
 */

const HTCChart = {
  /**
   * Internal Tooltip Helper
   */
  _tooltip: null,
  getTooltip() {
    if (!this._tooltip) {
      this._tooltip = d3.select("body").append("div")
        .attr("class", "htc-chart-tooltip")
        .style("opacity", 0)
        .style("position", "absolute")
        .style("pointer-events", "none");
    }
    return this._tooltip;
  },

  /**
   * Render a Bar Chart
   * @param {string} selector - CSS selector
   * @param {Array<Object>} data - Array of {label, value}
   * @param {Object} options - Custom options (width, height, color)
   */
  bar(selector, data, options = {}) {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = (options.width || 400) - margin.left - margin.right;
    const height = (options.height || 300) - margin.top - margin.bottom;
    const color = options.color || "var(--color-primary-500)";

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scaleBand()
      .range([0, width])
      .padding(0.1)
      .domain(data.map(d => d.label));

    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.value) * 1.1]);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.append("g")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .call(g => g.selectAll(".tick line").attr("stroke", "var(--border-base)").attr("stroke-dasharray", "2,2"))
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.selectAll(".bar")
      .data(data)
      .enter().append("rect")
      .attr("class", "htc-chart-bar-d3")
      .attr("x", d => x(d.label))
      .attr("width", x.bandwidth())
      .attr("y", d => y(d.value))
      .attr("height", d => height - y(d.value))
      .attr("fill", color)
      .attr("rx", 4)
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.label}: <strong>${d.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  /**
   * Render a Line Chart
   */
  line(selector, data, options = {}) {
    const margin = { top: 20, right: 20, bottom: 30, left: 40 };
    const width = (options.width || 400) - margin.left - margin.right;
    const height = (options.height || 300) - margin.top - margin.bottom;
    const color = options.color || "var(--color-primary-500)";

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width + margin.left + margin.right)
      .attr("height", height + margin.top + margin.bottom)
      .append("g")
      .attr("transform", `translate(${margin.left},${margin.top})`);

    const x = d3.scalePoint()
      .range([0, width])
      .domain(data.map(d => d.label));

    const y = d3.scaleLinear()
      .range([height, 0])
      .domain([0, d3.max(data, d => d.value) * 1.2]);

    svg.append("g")
      .attr("transform", `translate(0,${height})`)
      .call(d3.axisBottom(x).tickSize(0).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    svg.append("g")
      .call(d3.axisLeft(y).ticks(5).tickSize(-width).tickPadding(10))
      .call(g => g.select(".domain").remove())
      .call(g => g.selectAll(".tick line").attr("stroke", "var(--border-base)").attr("stroke-dasharray", "2,2"))
      .selectAll("text")
      .attr("fill", "var(--text-muted)");

    const line = d3.line()
      .x(d => x(d.label))
      .y(d => y(d.value))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(data)
      .attr("fill", "none")
      .attr("stroke", color)
      .attr("stroke-width", 3)
      .attr("d", line);

    // Area fill
    const area = d3.area()
      .x(d => x(d.label))
      .y0(height)
      .y1(d => y(d.value))
      .curve(d3.curveMonotoneX);

    svg.append("path")
      .datum(data)
      .attr("fill", color)
      .attr("fill-opacity", 0.1)
      .attr("d", area);

    // Dots
    svg.selectAll(".dot")
      .data(data)
      .enter().append("circle")
      .attr("cx", d => x(d.label))
      .attr("cy", d => y(d.value))
      .attr("r", 4)
      .attr("fill", "var(--bg-surface)")
      .attr("stroke", color)
      .attr("stroke-width", 2)
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.label}: <strong>${d.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  /**
   * Render a Pie/Donut Chart
   */
  _drawArc(selector, data, options, innerRadiusPercent = 0) {
    const width = options.width || 300;
    const height = options.height || 300;
    const radius = Math.min(width, height) / 2;
    const colors = options.colors || ["#3b82f6", "#10b981", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

    d3.select(selector).selectAll("*").remove();

    const svg = d3.select(selector)
      .append("svg")
      .attr("width", width)
      .attr("height", height)
      .append("g")
      .attr("transform", `translate(${width / 2},${height / 2})`);

    const pie = d3.pie().value(d => d.value);
    const arc = d3.arc()
      .innerRadius(radius * innerRadiusPercent)
      .outerRadius(radius * 0.8);

    const outerArc = d3.arc()
      .innerRadius(radius * 0.9)
      .outerRadius(radius * 0.9);

    const colorScale = d3.scaleOrdinal().range(colors);

    const arcs = svg.selectAll("arc")
      .data(pie(data))
      .enter()
      .append("g");

    arcs.append("path")
      .attr("d", arc)
      .attr("fill", (d, i) => colorScale(i))
      .attr("stroke", "var(--bg-surface)")
      .style("stroke-width", "2px")
      .on("mouseover", (e, d) => {
        const tip = this.getTooltip();
        tip.transition().duration(200).style("opacity", .9);
        tip.html(`${d.data.label}: <strong>${d.data.value}</strong>`)
          .style("left", (e.pageX + 10) + "px")
          .style("top", (e.pageY - 28) + "px");
      })
      .on("mouseout", () => {
        this.getTooltip().transition().duration(500).style("opacity", 0);
      });
  },

  pie(selector, data, options = {}) {
    this._drawArc(selector, data, options, 0);
  },

  donut(selector, data, options = {}) {
    this._drawArc(selector, data, options, 0.5);
  }
};

window.HTCChart = HTCChart;
