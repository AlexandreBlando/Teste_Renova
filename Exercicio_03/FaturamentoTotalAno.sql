SELECT 

    SUM(OD.UnitPrice * OD.Quantity * (1 - OD.Discount)) AS Total_Geral
FROM [Order Details] OD
JOIN Orders O ON O.OrderID = OD.OrderID
where O.OrderDate >= '1996-01-01' and O.OrderDate < '1997-01-01'
