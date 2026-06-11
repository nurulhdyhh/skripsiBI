<%@ page session="true" contentType="text/html; charset=ISO-8859-1" %>
<%@ taglib uri="http://www.tonbeller.com/jpivot" prefix="jp" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jstl/core" %>

<jp:mondrianQuery 
    id="query01"
    jdbcDriver="org.postgresql.Driver"
    jdbcUrl="jdbc:postgresql://dw_postgres:5432/sadaya"
    jdbcUser="postgres"
    jdbcPassword="admin"
    catalogUri="/WEB-INF/queries/schkerjasama.xml">

SELECT
NON EMPTY {[Measures].[Anggaran], [Measures].[Durasi Kerjasama]} ON COLUMNS,
NON EMPTY {([Time], [Jenis Kerjasama], [Satker])} ON ROWS
from [schkerjasama]
</jp:mondrianQuery>

<c:set var="title01" scope="session">
    Fakta Kerjasama | SADAYA
</c:set>