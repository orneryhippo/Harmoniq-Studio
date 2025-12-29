
import React, { useEffect, useRef } from 'react';
import * as d3 from 'd3';
import { NOTES } from '../constants';
import { MusicalKey } from '../types';

interface CircleProps {
  activeRoot: MusicalKey;
}

const CircleOfFifths: React.FC<CircleProps> = ({ activeRoot }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  
  // Circle of fifths order
  const fifths: MusicalKey[] = ['C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#', 'G#', 'D#', 'A#', 'F'];

  useEffect(() => {
    if (!svgRef.current) return;

    const width = 400;
    const height = 400;
    const radius = Math.min(width, height) / 2 - 20;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const g = svg.append('g')
      .attr('transform', `translate(${width / 2}, ${height / 2})`);

    const arc = d3.arc<any, any>()
      .innerRadius(radius * 0.6)
      .outerRadius(radius)
      .startAngle((d, i) => (i * 2 * Math.PI) / 12 - Math.PI / 12)
      .endAngle((d, i) => ((i + 1) * 2 * Math.PI) / 12 - Math.PI / 12)
      .padAngle(0.02)
      .cornerRadius(4);

    const segments = g.selectAll('.segment')
      .data(fifths)
      .enter()
      .append('path')
      .attr('class', 'segment')
      .attr('d', (d, i) => arc(null as any, i))
      .attr('fill', d => d === activeRoot ? '#818cf8' : '#1e293b')
      .attr('stroke', d => d === activeRoot ? '#4f46e5' : '#334155')
      .attr('stroke-width', 2)
      .style('cursor', 'pointer')
      .on('mouseover', function() {
        d3.select(this).transition().duration(200).attr('fill', d => d === activeRoot ? '#818cf8' : '#334155');
      })
      .on('mouseout', function() {
        d3.select(this).transition().duration(200).attr('fill', d => d === activeRoot ? '#818cf8' : '#1e293b');
      });

    g.selectAll('.label')
      .data(fifths)
      .enter()
      .append('text')
      .attr('transform', (d, i) => {
        const angle = (i * 2 * Math.PI) / 12;
        const x = Math.sin(angle) * (radius * 0.8);
        const y = -Math.cos(angle) * (radius * 0.8);
        return `translate(${x}, ${y})`;
      })
      .attr('dy', '0.35em')
      .attr('text-anchor', 'middle')
      .attr('fill', d => d === activeRoot ? '#ffffff' : '#94a3b8')
      .attr('font-weight', d => d === activeRoot ? 'bold' : 'normal')
      .attr('font-size', '16px')
      .text(d => d)
      .style('pointer-events', 'none');

  }, [activeRoot, fifths]);

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-slate-900 rounded-2xl border border-slate-800 shadow-xl">
      <h3 className="text-slate-400 text-sm font-semibold mb-4 uppercase tracking-wider">Circle of Fifths</h3>
      <svg ref={svgRef} width="400" height="400" viewBox="0 0 400 400" />
    </div>
  );
};

export default CircleOfFifths;
