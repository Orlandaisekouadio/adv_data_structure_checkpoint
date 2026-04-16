// Graph implementation using adjacency list

class Graph {
  constructor(isDirected = false) {
    this.adjList = new Map();
    this.isDirected = isDirected;
  }

  addVertex(vertex) {
    if (!this.adjList.has(vertex)) {
      this.adjList.set(vertex, []);
    }
  }

  addEdge(v1, v2) {
    this.addVertex(v1);
    this.addVertex(v2);

    this.adjList.get(v1).push(v2);

    if (!this.isDirected) {
      this.adjList.get(v2).push(v1);
    }
  }

  removeEdge(v1, v2) {
    if (this.adjList.has(v1)) {
      this.adjList.set(
        v1,
        this.adjList.get(v1).filter((v) => v !== v2),
      );
    }

    if (!this.isDirected && this.adjList.has(v2)) {
      this.adjList.set(
        v2,
        this.adjList.get(v2).filter((v) => v !== v1),
      );
    }
  }

  hasEdge(v1, v2) {
    return this.adjList.has(v1) && this.adjList.get(v1).includes(v2);
  }

  printGraph() {
    for (let [vertex, neighbors] of this.adjList) {
      console.log(vertex + " -> " + neighbors.join(", "));
    }
  }

  // DFS (Depth-First Search)
  dfs(start) {
    const visited = new Set();
    const result = [];

    const dfsRecursive = (vertex) => {
      if (!vertex) return;

      visited.add(vertex);
      result.push(vertex);

      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          dfsRecursive(neighbor);
        }
      }
    };

    dfsRecursive(start);
    console.log("DFS:", result.join(" -> "));
  }

  // BFS (Breadth-First Search)
  bfs(start) {
    const visited = new Set();
    const queue = [start];
    const result = [];

    visited.add(start);

    while (queue.length > 0) {
      const vertex = queue.shift();
      result.push(vertex);

      for (let neighbor of this.adjList.get(vertex)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    console.log("BFS:", result.join(" -> "));
  }
}

// ===== TEST =====

// Undirected graph
const graph = new Graph(false);

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "E");

console.log("Graph:");
graph.printGraph();

// Check edges
console.log("Has edge A-B:", graph.hasEdge("A", "B"));
console.log("Has edge A-D:", graph.hasEdge("A", "D"));

// Traversals
graph.dfs("A"); // Expected: A -> B -> D -> C -> E (order may vary)
graph.bfs("A"); // Expected: A -> B -> C -> D -> E

// Remove edge
graph.removeEdge("A", "B");
console.log("After removing edge A-B:");
graph.printGraph();

// ===== Directed graph test =====

const directedGraph = new Graph(true);

directedGraph.addEdge("1", "2");
directedGraph.addEdge("1", "3");
directedGraph.addEdge("2", "4");

console.log("\nDirected Graph:");
directedGraph.printGraph();

directedGraph.dfs("1"); // Expected: 1 -> 2 -> 4 -> 3
directedGraph.bfs("1"); // Expected: 1 -> 2 -> 3 -> 4
