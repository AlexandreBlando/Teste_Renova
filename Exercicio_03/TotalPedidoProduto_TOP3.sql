 SELECT TOP 3
    OD.ProductID,
    SUM(OD.Quantity ) AS TotalPedidoProduto
FROM [Order Details] OD
JOIN Orders O ON O.OrderID = OD.OrderID

GROUP BY OD.ProductID
ORDER BY TotalPedidoProduto DESC;