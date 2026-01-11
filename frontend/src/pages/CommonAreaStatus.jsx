import React, { useEffect, useState } from "react";
import axios from "axios";

const CommonAreaStatus = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);

  const storedUser = JSON.parse(localStorage.getItem("user"));
  const userId = storedUser._id;
  //console.log(userId);

  useEffect(() => {
    const fetchUserIssues = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/issue/getIssueStatus?userId=${userId}`);
        setIssues(response.data);
      } catch (error) {
        console.error("Failed to fetch issues", error);
      } finally {
        setLoading(false);
      }
    };

    fetchUserIssues();
  }, [userId]);

  return (
    <div className="container mx-auto py-10 px-4 text-light dark:text-dark">
      <h1 className="text-3xl font-bold mb-6 text-center">Status of Reported Issues</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {loading ? (
          <p>Loading...</p>
        ) : issues.length === 0 ? (
          <p>No issues reported yet.</p>
        ) : (
          <div className="space-y-4">
            {issues.map((issue) => (
              <div key={issue._id} className="border p-4 rounded shadow">
                <h2 className="text-xl font-semibold">{issue.issueCategory}</h2>
                <p className="text-sm text-gray-600">{issue.description}</p>
                <span
                    className={`inline-flex items-center gap-2 mt-2 px-3 py-1 rounded-full text-white text-xs font-medium ${
                        issue.issueStatus?.trim().toLowerCase() === "pending"
                        ? "bg-yellow-500"
                        : issue.issueStatus?.trim().toLowerCase() === "in progress"
                        ? "bg-blue-500"
                        : "bg-green-600"
                    }`}
                    >
                    {issue.issueStatus?.trim().toLowerCase() === "pending" && (
                        <>
                        ⏳ Pending
                        </>
                    )}
                    {issue.issueStatus?.trim().toLowerCase() === "in progress" && (
                        <>
                        🔧 In Progress
                        </>
                    )}
                    {issue.issueStatus?.trim().toLowerCase() === "resolved" && (
                        <>
                        ✅ Resolved
                        </>
                    )}
                    </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CommonAreaStatus;
