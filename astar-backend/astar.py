import heapq


def heuristic(a, b):
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def get_neighbors(node, rows, cols):

    row, col = node

    neighbors = []

    directions = [
        (-1, 0),
        (1, 0),
        (0, -1),
        (0, 1)
    ]

    for dr, dc in directions:

        nr = row + dr
        nc = col + dc

        if 0 <= nr < rows and 0 <= nc < cols:
            neighbors.append((nr, nc))

    return neighbors


def astar(start, goal, walls, rows=20, cols=20):

    open_set = []

    heapq.heappush(open_set, (0, start))

    came_from = {}

    g_score = {start: 0}

    f_score = {start: heuristic(start, goal)}

    visited_nodes = []

    while open_set:

        current = heapq.heappop(open_set)[1]

        visited_nodes.append(current)

        if current == goal:

            path = []

            while current in came_from:
                path.append(current)
                current = came_from[current]

            path.append(start)
            path.reverse()

            return {
                "path": path,
                "visited": visited_nodes
            }

        for neighbor in get_neighbors(current, rows, cols):

            if neighbor in walls:
                continue

            tentative_g = g_score[current] + 1

            if neighbor not in g_score or tentative_g < g_score[neighbor]:

                came_from[neighbor] = current

                g_score[neighbor] = tentative_g

                f_score[neighbor] = tentative_g + heuristic(
                    neighbor,
                    goal
                )

                heapq.heappush(
                    open_set,
                    (f_score[neighbor], neighbor)
                )

    return {
        "path": [],
        "visited": visited_nodes
    }