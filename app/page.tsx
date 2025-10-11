"use client";

import { useState, useMemo } from "react";
import { teams } from "@/data/teams";
import { problemDescriptions } from "@/data/problemDescriptions";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  
  const filteredTeams = useMemo(() => {
    if (!searchQuery.trim()) return teams;
    
    const query = searchQuery.toLowerCase();
    return teams.filter(
      (team) =>
        team.name.toLowerCase().includes(query) ||
        team.leader.toLowerCase().includes(query) ||
        team.problemStatement.toLowerCase().includes(query) ||
        team.id.toString().includes(query)
    );
  }, [searchQuery]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-4 py-8 md:py-12">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            TechFrontier Problem Statements
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Select a team to view their problem statement
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap justify-center gap-4 mt-6">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md px-6 py-3 border border-gray-200 dark:border-gray-700">
              <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                {teams.length}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Total Teams
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md px-6 py-3 border border-gray-200 dark:border-gray-700">
              <div className="text-3xl font-bold text-green-600 dark:text-green-400">
                {new Set(teams.map(t => t.problemStatement)).size}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Unique Problems
              </div>
            </div>
          </div>
        </div>

        {/* Search Bar */}
        <div className="max-w-2xl mx-auto mb-8">
          <input
            type="text"
            placeholder="Search by team name, leader, problem statement, or team number..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          {searchQuery && (
            <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 text-center">
              Found {filteredTeams.length} team{filteredTeams.length !== 1 ? 's' : ''}
            </p>
          )}
        </div>

        {/* Teams List */}
        <div className="max-w-6xl mx-auto">
          {filteredTeams.length > 0 ? (
            <div className="grid grid-cols-1 gap-6">
              {filteredTeams.map((team) => (
                <Card key={team.id} className="shadow-lg hover:shadow-xl transition-shadow">
                  <CardHeader className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-750">
                    <div className="flex items-start gap-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
                            #{team.id}
                          </span>
                          <CardTitle className="text-2xl text-gray-900 dark:text-white">
                            {team.name}
                          </CardTitle>
                        </div>
                        <CardDescription className="text-base text-gray-600 dark:text-gray-300">
                          Led by {team.leader}
                        </CardDescription>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-6">
                    <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg border-l-4 border-blue-500">
                      <h3 className="text-lg font-semibold text-blue-900 dark:text-blue-300 mb-3">
                        {team.problemStatement}
                      </h3>
                      <div className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-line text-sm">
                        {problemDescriptions[team.problemStatement] || "Description not available."}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-400 dark:text-gray-600 text-6xl mb-4">
                �
              </div>
              <h3 className="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">
                No teams found
              </h3>
              <p className="text-gray-500 dark:text-gray-500">
                Try adjusting your search criteria
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-700 mt-12">
        <div className="container mx-auto px-4 py-6 text-center text-gray-600 dark:text-gray-400">
          <p>TechFrontier Problem Statement Viewer © 2025</p>
        </div>
      </footer>
    </div>
  );
}
