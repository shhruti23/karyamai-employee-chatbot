'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronRight, Mail, Phone, MessageSquare } from 'lucide-react';
import { Avatar } from './ui/Avatar';
import Link from 'next/link';

export interface OrgNode {
    id: string;
    name: string;
    role: string;
    department: string;
    email: string;
    phone: string;
    avatar: string;
    ringColor: string;
    children?: OrgNode[];
}

interface OrgNodeCardProps {
    node: OrgNode;
    isRoot?: boolean;
    onToggle: () => void;
    isExpanded: boolean;
    hasChildren: boolean;
}

function OrgNodeCard({ node, isRoot = false, onToggle, isExpanded, hasChildren }: OrgNodeCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center"
        >
            <div
                className={`
                    relative bg-white dark:bg-gray-800 rounded-2xl p-4 shadow-lg border-2 
                    ${isRoot ? 'border-gray-800 dark:border-gray-200' : 'border-gray-200 dark:border-gray-700'}
                    hover:shadow-xl transition-all duration-300 cursor-pointer group
                    min-w-[180px] max-w-[220px]
                `}
                onClick={hasChildren ? onToggle : undefined}
            >
                {/* Avatar with colored ring */}
                <div className="flex justify-center mb-3">
                    <div
                        className={`
                            relative w-20 h-20 rounded-full p-1 
                            ${node.ringColor}
                        `}
                    >
                        <Avatar
                            src={node.avatar}
                            alt={node.name}
                            size="lg"
                            className="w-full h-full rounded-full border-4 border-white dark:border-gray-800"
                        />
                        {/* Online indicator */}
                        <div className="absolute bottom-1 right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"></div>
                    </div>
                </div>

                {/* Info */}
                <div className="text-center">
                    <h4 className="font-bold text-gray-900 dark:text-white text-sm truncate">{node.name}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 truncate">{node.role}</p>
                </div>

                {/* Expand indicator */}
                {hasChildren && (
                    <div className="absolute -bottom-3 left-1/2 transform -translate-x-1/2 bg-white dark:bg-gray-800 rounded-full p-1 shadow-md border border-gray-200 dark:border-gray-700">
                        {isExpanded ? (
                            <ChevronDown className="w-4 h-4 text-gray-500" />
                        ) : (
                            <ChevronRight className="w-4 h-4 text-gray-500" />
                        )}
                    </div>
                )}

                {/* Hover Actions */}
                <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity flex space-x-1">
                    <button
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-1.5 bg-blue-50 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/50 transition-colors"
                        title={node.email}
                    >
                        <Mail className="w-3 h-3" />
                    </button>
                    <button
                        onClick={(e) => { e.stopPropagation(); }}
                        className="p-1.5 bg-green-50 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-lg hover:bg-green-100 dark:hover:bg-green-900/50 transition-colors"
                        title={node.phone}
                    >
                        <Phone className="w-3 h-3" />
                    </button>
                </div>
            </div>
        </motion.div>
    );
}

interface OrgTreeBranchProps {
    nodes: OrgNode[];
    expandedNodes: Set<string>;
    toggleNode: (id: string) => void;
    level: number;
}

function OrgTreeBranch({ nodes, expandedNodes, toggleNode, level }: OrgTreeBranchProps) {
    return (
        <div className="flex justify-center gap-4 flex-wrap">
            {nodes.map((node) => {
                const isExpanded = expandedNodes.has(node.id);
                const hasChildren = node.children && node.children.length > 0;

                return (
                    <div key={node.id} className="flex flex-col items-center">
                        <OrgNodeCard
                            node={node}
                            isRoot={level === 0}
                            hasChildren={!!hasChildren}
                            isExpanded={isExpanded}
                            onToggle={() => toggleNode(node.id)}
                        />

                        {/* Connection lines and children */}
                        <AnimatePresence>
                            {hasChildren && isExpanded && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex flex-col items-center overflow-visible"
                                >
                                    {/* Vertical line */}
                                    <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mt-4"></div>

                                    {/* Horizontal connector for multiple children */}
                                    {node.children!.length > 1 && (
                                        <div className="relative w-full flex justify-center">
                                            <div
                                                className="h-0.5 bg-gray-300 dark:bg-gray-600"
                                                style={{
                                                    width: `${Math.min(node.children!.length * 200, 800)}px`
                                                }}
                                            ></div>
                                        </div>
                                    )}

                                    {/* Children nodes */}
                                    <div className="flex justify-center gap-6 mt-0 flex-wrap">
                                        {node.children!.map((child, index) => {
                                            const childExpanded = expandedNodes.has(child.id);
                                            const childHasChildren = child.children && child.children.length > 0;

                                            return (
                                                <div key={child.id} className="flex flex-col items-center">
                                                    {/* Vertical line to each child */}
                                                    <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-600"></div>

                                                    <OrgNodeCard
                                                        node={child}
                                                        hasChildren={!!childHasChildren}
                                                        isExpanded={childExpanded}
                                                        onToggle={() => toggleNode(child.id)}
                                                    />

                                                    {/* Recursive children */}
                                                    <AnimatePresence>
                                                        {childHasChildren && childExpanded && (
                                                            <motion.div
                                                                initial={{ opacity: 0, height: 0 }}
                                                                animate={{ opacity: 1, height: 'auto' }}
                                                                exit={{ opacity: 0, height: 0 }}
                                                                className="flex flex-col items-center overflow-visible"
                                                            >
                                                                <div className="w-0.5 h-8 bg-gray-300 dark:bg-gray-600 mt-4"></div>

                                                                {child.children!.length > 1 && (
                                                                    <div className="relative w-full flex justify-center">
                                                                        <div
                                                                            className="h-0.5 bg-gray-300 dark:bg-gray-600"
                                                                            style={{
                                                                                width: `${Math.min(child.children!.length * 200, 600)}px`
                                                                            }}
                                                                        ></div>
                                                                    </div>
                                                                )}

                                                                <div className="flex justify-center gap-4 mt-0 flex-wrap">
                                                                    {child.children!.map((grandChild) => {
                                                                        const gcExpanded = expandedNodes.has(grandChild.id);
                                                                        const gcHasChildren = grandChild.children && grandChild.children.length > 0;

                                                                        return (
                                                                            <div key={grandChild.id} className="flex flex-col items-center">
                                                                                <div className="w-0.5 h-6 bg-gray-300 dark:bg-gray-600"></div>
                                                                                <OrgNodeCard
                                                                                    node={grandChild}
                                                                                    hasChildren={!!gcHasChildren}
                                                                                    isExpanded={gcExpanded}
                                                                                    onToggle={() => toggleNode(grandChild.id)}
                                                                                />
                                                                            </div>
                                                                        );
                                                                    })}
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                );
            })}
        </div>
    );
}

interface OrgTreeProps {
    data: OrgNode;
    department: string;
}

export function OrgTree({ data, department }: OrgTreeProps) {
    const [expandedNodes, setExpandedNodes] = useState<Set<string>>(new Set([data.id]));

    const toggleNode = (id: string) => {
        setExpandedNodes(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const expandAll = () => {
        const allIds = new Set<string>();
        const collectIds = (node: OrgNode) => {
            allIds.add(node.id);
            node.children?.forEach(collectIds);
        };
        collectIds(data);
        setExpandedNodes(allIds);
    };

    const collapseAll = () => {
        setExpandedNodes(new Set([data.id]));
    };

    return (
        <div className="w-full">
            {/* Controls */}
            <div className="flex justify-end gap-2 mb-6">
                <button
                    onClick={expandAll}
                    className="px-4 py-2 text-sm font-medium text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/40 transition-colors"
                >
                    Expand All
                </button>
                <button
                    onClick={collapseAll}
                    className="px-4 py-2 text-sm font-medium text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
                >
                    Collapse All
                </button>
            </div>

            {/* Tree */}
            <div className="overflow-x-auto pb-8">
                <div className="min-w-fit py-8 px-4">
                    <OrgTreeBranch
                        nodes={[data]}
                        expandedNodes={expandedNodes}
                        toggleNode={toggleNode}
                        level={0}
                    />
                </div>
            </div>
        </div>
    );
}
