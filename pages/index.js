import Layout from '../components/layout';
import styles from '../styles/Home.module.css';
import Link from 'next/link';
import utilStyles from '../styles/utils.module.css';
import { getSortedPostsData } from '../lib/posts';
import Date from '../components/date';

export async function getStaticProps() {
  const allPostsData = getSortedPostsData();

  return {
    props: {
      allPostsData,
    },
  };
}

export default function Home({allPostsData}) {
  return (
    <Layout>
      
     <div className={styles.titleBox}>
       <h1 className={styles.title}>Our Blog</h1>
     </div>


      <div className={styles.container}>
        <div className={styles.card}>
          <img
            src="/images/profile.jpg"
            alt="post image"
            className={styles.image}
          />

          <h3>My First Post</h3>

          <p>
          Just trying to learn more abt nextjs.
          </p>

          <span className={styles.date}>June 22, 2026</span>

          
         <Link href="/posts/first-post">
            <button className={styles.button}>Read More</button>
         </Link>

        </div>
      </div>
      <section className={`${utilStyles.headingMd} ${utilStyles.padding1px}`}>
        <h2 className={utilStyles.headingLg}>Blog</h2>
        <ul className={utilStyles.list}>
          {allPostsData.map(({ id, date, title }) => (
            <li className={utilStyles.listItem} key={id}>
               <Link href={`/posts/${id}`}>{title}</Link>
               <br />
               <small className={utilStyles.lightText}>
                 {date &&<Date dateString={date} /> }
               </small>
            </li>
          ))}
        </ul>
      </section>
    </Layout>
  );
}