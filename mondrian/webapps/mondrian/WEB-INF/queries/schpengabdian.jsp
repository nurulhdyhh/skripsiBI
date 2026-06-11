<%@ page session="true" contentType="text/html; charset=ISO-8859-1" %>
<%@ taglib uri="http://www.tonbeller.com/jpivot" prefix="jp" %>
<%@ taglib prefix="c" uri="http://java.sun.com/jstl/core" %>

<jp:mondrianQuery 
    id="query01"
    jdbcDriver="org.postgresql.Driver"
    jdbcUrl="jdbc:postgresql://dw_postgres:5432/sadaya"
    jdbcUser="postgres"
    jdbcPassword="admin"
    catalogUri="/WEB-INF/queries/schpengabdian.xml">

SELECT
NON EMPTY {[Measures].[AVG Usulan Anggaran], [Measures].[Durasi Kegiatan]} ON COLUMNS,
NON EMPTY
Hierarchize(
    CrossJoin(
        [Semester].[All semester],
        CrossJoin(
            [Skim].[All Skim],
            [Bidang Fokus].[All Bidang Fokus]
            )
    )
) ON ROWS
FROM [schpengabdian]

</jp:mondrianQuery>

<c:set var="title01" scope="session">
    Fakta Pengabdian | SADAYA
</c:set>