SELECT TOP 5
    O.CustomerID,
    SUM(OD.UnitPrice * OD.Quantity * (1 - OD.Discount)) AS TotalPedidoCliente
FROM [Order Details] OD
JOIN Orders O ON O.OrderID = OD.OrderID

GROUP BY O.CustomerID
ORDER BY TotalPedidoCliente DESC;
